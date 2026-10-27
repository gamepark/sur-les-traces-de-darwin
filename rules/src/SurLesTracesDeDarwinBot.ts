import { isMoveItemType, isMoveItemTypeAtOnce, MaterialGame, MaterialMove, RandomBot } from '@gamepark/rules-api'
import { LocationType } from './material/LocationType'
import { MaterialType } from './material/MaterialType'
import { Theory } from './material/Theory'
import { PlayerColor } from './PlayerColor'
import { ScoreHelper } from './rules/helpers/ScoreHelper'
import { RuleId } from './rules/RuleId'
import { SurLesTracesDeDarwinRules } from './SurLesTracesDeDarwinRules'

/** How often the bot spends a Guide (Sail or Probe) when it could take a tile at once */
const GUIDE_CHANCE = 0.15
/** How often the bot prefers an animal that fills an empty space of its notebook, when there is one */
const EMPTY_SPACE_CHANCE = 0.6

/**
 * A light opponent: it plays a random legal move, a little guided so that its game looks sensible without being strong.
 * It seldom spends a Guide, so that it does not sail back and forth; it rather fills the empty spaces of its notebook;
 * with a 7th Theory, it returns the one that is worth least to it now.
 */
export class SurLesTracesDeDarwinBot extends RandomBot<MaterialGame, MaterialMove, PlayerColor> {
  constructor(player: PlayerColor) {
    super(SurLesTracesDeDarwinRules, player)
  }

  override getLegalMoves(game: MaterialGame): MaterialMove[] {
    const moves = super.getLegalMoves(game)
    switch (game.rule?.id) {
      case RuleId.Study:
        return this.studyMoves(game, moves)
      case RuleId.ReturnTheory:
        return this.returnTheoryMoves(game, moves)
      default:
        return moves
    }
  }

  studyMoves(game: MaterialGame, moves: MaterialMove[]) {
    const takeTile = moves.filter((move) => isMoveItemType(MaterialType.Tile)(move) && move.location.player === this.player)
    const useGuide = moves.filter((move) => isMoveItemType(MaterialType.Beagle)(move) || isMoveItemTypeAtOnce(MaterialType.Tile)(move))
    if (useGuide.length && (!takeTile.length || Math.random() < GUIDE_CHANCE)) return useGuide
    if (!takeTile.length) return moves
    const tiles = new SurLesTracesDeDarwinRules(game).material(MaterialType.Tile)
    const onEmptySpace = takeTile.filter(
      (move) =>
        isMoveItemType(MaterialType.Tile)(move) &&
        move.location.type === LocationType.AnimalSpace &&
        !tiles.location(LocationType.AnimalSpace).player(this.player).location((l) => l.x === move.location.x && l.y === move.location.y).length
    )
    return onEmptySpace.length && Math.random() < EMPTY_SPACE_CHANCE ? onEmptySpace : takeTile
  }

  returnTheoryMoves(game: MaterialGame, moves: MaterialMove[]) {
    const rules = new SurLesTracesDeDarwinRules(game)
    const score = new ScoreHelper(game, this.player)
    const worth = (move: MaterialMove) =>
      isMoveItemType(MaterialType.Theory)(move) ? score.getTheoryScore(rules.material(MaterialType.Theory).getItem<Theory>(move.itemIndex).id) : Infinity
    const least = Math.min(...moves.map(worth))
    return moves.filter((move) => worth(move) === least)
  }
}
