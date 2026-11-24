import {
  getEnumValues,
  isCustomMove,
  isMoveItemType,
  isMoveItemTypeAtOnce,
  MaterialGame,
  MaterialMove,
  RandomBot
} from '@gamepark/rules-api'
import { maxBy, sampleSize } from 'es-toolkit/compat'
import { NotebookEvaluation } from './bot/NotebookEvaluation'
import { Taste } from './bot/Taste'
import { LocationType } from './material/LocationType'
import { MaterialType } from './material/MaterialType'
import { Theory, TheoryDescriptions } from './material/Theory'
import { isCharacter, isExpansionTile, Tile } from './material/Tile'
import { PlayerColor } from './PlayerColor'
import { EnglandHelper } from './rules/helpers/EnglandHelper'
import { JourneyHelper } from './rules/helpers/JourneyHelper'
import { NotebookHelper } from './rules/helpers/NotebookHelper'
import { Memory } from './rules/Memory'
import { SurLesTracesDeDarwinRules } from './SurLesTracesDeDarwinRules'

type Game = MaterialGame<PlayerColor, MaterialType, LocationType>

/** How much the tastes of the bot weigh against the value of its moves, in VP (see Taste) */
const TASTE_AMPLITUDE = 1
/** A Probe reveals 3 tiles the bot does not know: it imagines this many draws of them */
const PROBE_DRAWS = 4
/** A Theory on top of a draw pile is unknown: it imagines this many of the Theories it has not seen there */
const THEORY_DRAWS = 4
/** The choices that follow a move in the same turn (a Theory, a tile after a Guide, a correspondence): how deep it looks */
const MAX_DEPTH = 3
/** The moves played to follow the consequences of a choice, at most: far more than a turn needs */
const MAX_CONSEQUENCES = 200
/**
 * The games the bot plays in its head for a move, at most: past them, the choices that are left are not looked into (a
 * correspondence with Emma Darwin and Charles Darwin can open hundreds), and the notebook is evaluated as it stands
 */
const MAX_SIMULATIONS = 300

/**
 * A bot that plays well, without crushing its opponents. It evaluates its notebook in the VP it can expect at the end of
 * the game, from what it sees only (its view of the game, see NotebookEvaluation). It plays each of its moves on a copy
 * of the game, with its consequences and the choices that follow in the same turn (the Theory a covered animal gives,
 * the tile taken after a Sail, a correspondence), and keeps the one that leaves the best notebook. A Probe, which
 * reveals tiles it does not know, is weighed on a few draws of the tiles it has not seen. A Theory on top of a draw pile
 * is worth the average of the ones it has not seen. Its tastes (see Taste) make it play a good move rather than always
 * the best one, and it never takes a tile just to deny it to another naturalist.
 */
export class SurLesTracesDeDarwinBot extends RandomBot<MaterialGame, MaterialMove, PlayerColor> {
  /** The games the bot may still play in its head for the move it is choosing */
  private budget = MAX_SIMULATIONS

  constructor(player: PlayerColor) {
    super(SurLesTracesDeDarwinRules, player)
  }

  override run(game: MaterialGame): MaterialMove[] {
    const legalMoves = this.getLegalMoves(game)
    if (legalMoves.length <= 1) return legalMoves
    const view = new SurLesTracesDeDarwinRules(game).getPlayerView(this.player) as Game
    this.budget = MAX_SIMULATIONS
    const taste = new Taste(this.player, new NotebookHelper(view, this.player).animals.length, TASTE_AMPLITUDE)
    const move = maxBy(legalMoves, (move) => this.outcome(view, move, 0) + taste.of(this.key(view, move)))
    return move ? [move] : super.run(game)
  }

  /** What a move is worth: the notebook it leaves, once its consequences and the choices it leads to are played */
  private outcome(view: Game, move: MaterialMove, depth: number): number {
    if (isMoveItemTypeAtOnce(MaterialType.Tile)(move)) return this.probe(view)
    if (this.isFromDrawPile(view, move)) return this.unknownTheory(view, move)
    this.budget--
    const game = JSON.parse(JSON.stringify(view)) as Game
    const rules = new SurLesTracesDeDarwinRules(game)
    const queue: MaterialMove[] = [move]
    try {
      for (let i = 0; queue.length && i < MAX_CONSEQUENCES; i++) {
        queue.unshift(...rules.play(queue.shift()!))
      }
    } catch {
      // A consequence that reads a piece hidden to the bot (a Classification drawn from the bag): the notebook as it is
    }
    return this.bestChoice(game, depth + 1)
  }

  /** The best of the choices the bot still has to make in its turn, or its notebook when the turn is over */
  private bestChoice(game: Game, depth: number): number {
    const rules = new SurLesTracesDeDarwinRules(game)
    if (depth <= MAX_DEPTH && this.budget > 0 && !rules.isOver() && game.rule?.player === this.player) {
      const moves = rules.getLegalMoves(this.player)
      if (moves.length) return Math.max(...moves.map((move) => this.outcome(game, move, depth)))
    }
    return new NotebookEvaluation(game, this.player).value()
  }

  /**
   * A Probe spends a Guide and replaces the 3 tiles facing the Beagle with 3 tiles of the draw pile, unknown: the bot
   * draws them a few times among the tiles it has not seen, and takes the average of the best tile it would then take
   */
  private probe(view: Game): number {
    const unseen = this.unseenTiles(view)
    if (unseen.length < 3) return -Infinity
    let total = 0
    for (let draw = 0; draw < PROBE_DRAWS; draw++) {
      const game = JSON.parse(JSON.stringify(view)) as Game
      const rules = new SurLesTracesDeDarwinRules(game)
      const journey = new JourneyHelper(game)
      const spaces = journey.facingSpaces
      rules.play(journey.facingTiles.deleteItemsAtOnce())
      const tiles = sampleSize(unseen, 3)
      rules.play(rules.material(MaterialType.Tile).createItemsAtOnce(spaces.map((space, i) => ({ id: tiles[i], location: { type: LocationType.JourneySpace, ...space } }))))
      rules.play(new NotebookHelper(game, this.player).guides.limit(1).moveItem({ type: LocationType.GuideSupply }))
      rules.memorize(Memory.GuideUsed, true)
      total += this.bestChoice(game, 1)
    }
    return total / PROBE_DRAWS
  }

  /** The tiles the bot has not seen: the ones of the game, in the draw pile or left in the box */
  private unseenTiles(view: Game): Tile[] {
    const seen = new SurLesTracesDeDarwinRules(view)
      .material(MaterialType.Tile)
      .getItems<Tile>()
      .map((item) => item.id)
      .filter((id) => id !== undefined)
    const inGame = new EnglandHelper(view).isPlayed ? (tile: Tile) => !isCharacter(tile) : (tile: Tile) => !isExpansionTile(tile)
    return getEnumValues(Tile).filter((tile) => inGame(tile) && !seen.includes(tile))
  }

  private isFromDrawPile(view: Game, move: MaterialMove) {
    return (
      isMoveItemType(MaterialType.Theory)(move) &&
      move.location.type === LocationType.TheorySpace &&
      new SurLesTracesDeDarwinRules(view).material(MaterialType.Theory).getItem(move.itemIndex).location.type === LocationType.TheoryDeck
    )
  }

  /** The Theory on top of a draw pile, unknown: the average of the Theories the bot has not seen, taken there */
  private unknownTheory(view: Game, move: MaterialMove): number {
    const unseen = sampleSize(this.unseenTheories(view), THEORY_DRAWS)
    if (!unseen.length || !isMoveItemType(MaterialType.Theory)(move)) return -Infinity
    const values = unseen.map((theory) => {
      const game = JSON.parse(JSON.stringify(view)) as Game
      const rules = new SurLesTracesDeDarwinRules(game)
      rules.play(rules.material(MaterialType.Theory).index(move.itemIndex).deleteItem())
      rules.play(rules.material(MaterialType.Theory).createItem({ id: theory, location: { type: LocationType.TheoryDisplay, x: 9 } }))
      const index = rules.material(MaterialType.Theory).location((location) => location.type === LocationType.TheoryDisplay && location.x === 9).getIndex()
      return this.outcome(game, rules.material(MaterialType.Theory).index(index).moveItem({ type: LocationType.TheorySpace, player: this.player }), 0)
    })
    return values.reduce((sum, value) => sum + value, 0) / values.length
  }

  /** The copies of the Theories the bot has not seen: in the draw piles */
  private unseenTheories(view: Game): Theory[] {
    const seen = new SurLesTracesDeDarwinRules(view)
      .material(MaterialType.Theory)
      .getItems<Theory>()
      .map((item) => item.id)
      .filter((id) => id !== undefined)
    return getEnumValues(Theory).flatMap((theory) => {
      const left = TheoryDescriptions[theory].copies - seen.filter((id) => id === theory).length
      return Array<Theory>(Math.max(0, left)).fill(theory)
    })
  }

  /** What the tastes of the bot are about: a tile, a Theory, a Guide, the end of the turn */
  private key(view: Game, move: MaterialMove): number {
    const rules = new SurLesTracesDeDarwinRules(view)
    if (isMoveItemType(MaterialType.Tile)(move)) return rules.material(MaterialType.Tile).getItem<Tile>(move.itemIndex).id ?? 0
    if (isMoveItemType(MaterialType.Theory)(move)) return 1000 + (rules.material(MaterialType.Theory).getItem<Theory>(move.itemIndex).id ?? 0)
    if (isMoveItemType(MaterialType.Beagle)(move)) return 2000 + (move.location.x ?? 0)
    if (isMoveItemTypeAtOnce(MaterialType.Tile)(move)) return 3000
    if (isCustomMove(move)) return 4000
    return 5000
  }
}
