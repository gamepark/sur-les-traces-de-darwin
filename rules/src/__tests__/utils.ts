import { MaterialGame, MaterialMove } from '@gamepark/rules-api'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { PlayerColor } from '../PlayerColor'
import { SurLesTracesDeDarwinRules } from '../SurLesTracesDeDarwinRules'
import { SurLesTracesDeDarwinSetup } from '../SurLesTracesDeDarwinSetup'

export type Game = MaterialGame<PlayerColor, MaterialType, LocationType>

export const newGame = (players: number, correspondences = false): Game =>
  new SurLesTracesDeDarwinSetup().setup({ players: Array.from({ length: players }, (_, i) => ({ id: i + 1 })), correspondences })

/** Plays a move and its consequences depth first, as the framework does */
export const playMove = (rules: SurLesTracesDeDarwinRules, move: MaterialMove) => {
  const queue: MaterialMove[] = [move]
  while (queue.length > 0) {
    queue.unshift(...rules.play(rules.randomize(queue.shift()!)))
  }
}

export const playRandomGame = (
  players: number,
  choose = (moves: MaterialMove[]) => moves[Math.floor(Math.random() * moves.length)],
  correspondences = false
) => {
  const game = newGame(players, correspondences)
  const rules = new SurLesTracesDeDarwinRules(game)
  let turns = 0
  while (!rules.isOver()) {
    const player = rules.getActivePlayer()!
    const moves = rules.getLegalMoves(player)
    if (!moves.length) throw new Error(`No legal move for ${player} in rule ${game.rule?.id}`)
    playMove(rules, choose(moves))
    if (++turns > 1000) throw new Error('Game does not end')
  }
  return rules
}
