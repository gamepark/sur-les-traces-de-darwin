import { isMoveItemType, isMoveItemTypeAtOnce, MaterialGame, MaterialMove, RandomBot } from '@gamepark/rules-api'
import { describe, expect, it } from 'vitest'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { PlayerColor } from '../PlayerColor'
import { RuleId } from '../rules/RuleId'
import { SurLesTracesDeDarwinBot } from '../SurLesTracesDeDarwinBot'
import { SurLesTracesDeDarwinRules } from '../SurLesTracesDeDarwinRules'
import { newGame, playMove } from './utils'

/**
 * The bot before this one: a random legal move, a little guided (it seldom spends a Guide, it rather fills the empty
 * spaces of its notebook)
 */
class LightBot extends RandomBot<MaterialGame, MaterialMove, PlayerColor> {
  constructor(player: PlayerColor) {
    super(SurLesTracesDeDarwinRules, player)
  }

  override getLegalMoves(game: MaterialGame): MaterialMove[] {
    const moves = super.getLegalMoves(game)
    if (game.rule?.id !== RuleId.Study) return moves
    const takeTile = moves.filter((move) => isMoveItemType(MaterialType.Tile)(move) && move.location.player === this.player)
    const useGuide = moves.filter((move) => isMoveItemType(MaterialType.Beagle)(move) || isMoveItemTypeAtOnce(MaterialType.Tile)(move))
    if (useGuide.length && (!takeTile.length || Math.random() < 0.15)) return useGuide
    if (!takeTile.length) return moves
    const tiles = new SurLesTracesDeDarwinRules(game).material(MaterialType.Tile).location(LocationType.AnimalSpace).player(this.player)
    const onEmptySpace = takeTile.filter(
      (move) =>
        isMoveItemType(MaterialType.Tile)(move) &&
        move.location.type === LocationType.AnimalSpace &&
        !tiles.location((l) => l.x === move.location.x && l.y === move.location.y).length
    )
    return onEmptySpace.length && Math.random() < 0.6 ? onEmptySpace : takeTile
  }
}

type BotKind = 'heuristic' | 'light'
const createBot = (kind: BotKind, player: PlayerColor) => (kind === 'heuristic' ? new SurLesTracesDeDarwinBot(player) : new LightBot(player))

/** The time the heuristic bot took to choose each move */
const times: number[] = []
const percentile = (p: number) => [...times].sort((a, b) => a - b)[Math.floor((times.length - 1) * p)].toFixed(0)

/** Plays a whole game between the bots, each seat with its kind of bot, and gives the scores by seat */
const playGame = (kinds: BotKind[], correspondences: boolean): number[] => {
  const rules = new SurLesTracesDeDarwinRules(newGame(kinds.length, correspondences))
  const bots = new Map(rules.players.map((player, i) => [player, createBot(kinds[i], player)]))
  for (let actions = 0; !rules.isOver(); actions++) {
    expect(actions, 'the game ends').toBeLessThan(1000)
    const player = rules.getActivePlayer()!
    const start = performance.now()
    const moves = bots.get(player)!.run(JSON.parse(JSON.stringify(rules.game)))
    if (kinds[rules.players.indexOf(player)] === 'heuristic') times.push(performance.now() - start)
    expect(moves.length, `the bot ${player} has a move (rule ${rules.game.rule?.id})`).toBe(1)
    playMove(rules, moves[0])
  }
  return rules.players.map((player) => rules.getScore(player))
}

describe('SurLesTracesDeDarwinBot strength', () => {
  it.each([
    [2, false],
    [3, false],
    [4, false],
    [2, true],
    [3, true],
    [4, true]
  ])('beats the former bot most of the time at %i players (Correspondances: %s)', (count, correspondences) => {
    const games = 20
    let wins = 0
    let gap = 0
    for (let game = 0; game < games; game++) {
      // The heuristic bot changes seat from one game to the next
      const seat = game % count
      const kinds = Array.from({ length: count }, (_, i): BotKind => (i === seat ? 'heuristic' : 'light'))
      const scores = playGame(kinds, correspondences)
      const best = Math.max(...scores.filter((_, i) => i !== seat))
      if (scores[seat] > best) wins++
      gap += scores[seat] - best
    }
    console.info(
      `${count} players${correspondences ? ' with Correspondances' : ''}: the bot wins ${wins}/${games}, ${(gap / games).toFixed(1)} VP ahead of the best former bot on average, moves in ${percentile(0.5)}ms (median), ${percentile(0.99)}ms (99%), ${percentile(1)}ms (max)`
    )
    expect(wins / games).toBeGreaterThanOrEqual(0.75)
  }, 300_000)
})
