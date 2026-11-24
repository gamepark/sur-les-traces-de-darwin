import { describe, expect, it } from 'vitest'
import { PlayerColor } from '../PlayerColor'
import { SurLesTracesDeDarwinBot } from '../SurLesTracesDeDarwinBot'
import { SurLesTracesDeDarwinRules } from '../SurLesTracesDeDarwinRules'
import { newGame, playMove } from './utils'

/** A game played by the bot only, move by move as the framework asks it */
const playBotGame = (players: number, correspondences = false) => {
  const game = newGame(players, correspondences)
  const rules = new SurLesTracesDeDarwinRules(game)
  let moves = 0
  while (!rules.isOver()) {
    const player = rules.getActivePlayer() as PlayerColor
    const [move] = new SurLesTracesDeDarwinBot(player).run(JSON.parse(JSON.stringify(game)))
    expect(move).toBeDefined()
    playMove(rules, move)
    if (++moves > 500) throw new Error('The bot does not end the game')
  }
  return { rules, moves }
}

describe('Bot', () => {
  it.each([2, 3, 4, 5])('plays %i-player games to the end, without looping', (players) => {
    for (let i = 0; i < 10; i++) {
      const { rules, moves } = playBotGame(players)
      expect(rules.isOver()).toBe(true)
      // 12 tiles per naturalist, a few Guides and Theories more: far from an endless game
      expect(moves).toBeLessThan(players * 12 * 4)
    }
    // The bot plays each move in its head first: a game takes about a second
  }, 60_000)

  it.each([2, 3, 4, 5])('plays %i-player games of the Correspondances expansion to the end', (players) => {
    for (let i = 0; i < 10; i++) {
      const { rules, moves } = playBotGame(players, true)
      expect(rules.isOver()).toBe(true)
      expect(moves).toBeLessThan(players * 12 * 8)
    }
  }, 60_000)
})
