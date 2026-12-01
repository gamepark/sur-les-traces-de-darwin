// @vitest-environment node
import { wrapRulesWithTutorial } from '@gamepark/react-game/dist/components/tutorial/TutorialRulesWrapper'
import { applyAutomaticMoves, MaterialMove, MoveKind, playAction } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Theory } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import { isCharacter, Tile } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { NotebookHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { ScoreHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/ScoreHelper'
import { RuleId } from '@gamepark/sur-les-traces-de-darwin/rules/RuleId'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { describe, expect, it, vi } from 'vitest'
import { Tutorial } from './Tutorial'
import { me, opponent } from './TutorialSetup'

// The whole framework reads the browser when it is imported: only the tutorial is needed here
vi.mock('@gamepark/react-game', () => import('@gamepark/react-game/dist/components/tutorial/MaterialTutorial'))

const tutorial = new Tutorial()
wrapRulesWithTutorial(tutorial, SurLesTracesDeDarwinRules)

const newTutorial = () => {
  const [game] = tutorial.setupTutorial()
  const rules = new SurLesTracesDeDarwinRules(game)
  applyAutomaticMoves(rules)
  return rules
}

const beagleSpace = (rules: SurLesTracesDeDarwinRules) => rules.material(MaterialType.Beagle).getItem()!.location.x
const facing = (rules: SurLesTracesDeDarwinRules, x: number, y: number) =>
  rules.material(MaterialType.Tile).location(LocationType.JourneySpace).location((l) => l.x === x && l.y === y).getItem<Tile>()!.id

/** Plays the scripted part as the player and the bot do; calls back before each of my moves, and returns the rules once the script is over */
const playScript = (onMyMove: (rules: SurLesTracesDeDarwinRules, step: number) => void = () => {}) => {
  const rules = newTutorial()
  for (let turns = 0; rules.game.tutorial!.step < tutorial.steps.length; turns++) {
    expect(turns, 'the script never ends').toBeLessThan(200)
    const opponentMove = tutorial.getNextMove(rules)
    if (opponentMove) {
      expect(rules.isLegalMove(opponent, opponentMove), `the opponent cannot play at step ${rules.game.tutorial!.step}`).toBe(true)
      playAction(rules, opponentMove, opponent)
      continue
    }
    const moves = rules.getLegalMoves(me)
    expect(moves.length, `nothing to play at step ${rules.game.tutorial!.step} (rule ${rules.game.rule?.id})`).toBeGreaterThan(0)
    onMyMove(rules, rules.game.tutorial!.step)
    // A move of the game when the step asks for one, else the button of the popup
    const gameMoves = moves.filter((move: MaterialMove) => move.kind !== MoveKind.LocalMove)
    expect(gameMoves.length, `more than one move allowed at step ${rules.game.tutorial!.step}`).toBeLessThanOrEqual(1)
    playAction(rules, gameMoves[0] ?? moves[0], me)
  }
  return rules
}

describe('Tutorial', () => {
  it('lays the tiles and the Theories of the scenario', () => {
    for (let i = 0; i < 20; i++) {
      const rules = newTutorial()
      expect(rules.game.rule).toMatchObject({ id: RuleId.Study, player: me })
      expect(beagleSpace(rules)).toBe(1)
      expect(facing(rules, 1, 0)).toBe(Tile.Koala)
      expect(facing(rules, 0, 1)).toBe(Tile.Lion)
      expect(facing(rules, 2, 1)).toBe(Tile.BengalTiger)
      expect(facing(rules, 2, 2)).toBe(Tile.RedKangaroo)
      expect(isCharacter(facing(rules, 1, 1)), 'a character in the middle of the Journey board').toBe(true)
      expect(facing(rules, 1, 1)).not.toBe(Tile.ConradMartens)
      const deck = rules.material(MaterialType.Tile).location(LocationType.TileDeck)
      expect(deck).toHaveLength(24)
      expect(deck.deck().getItem()!.id).toBe(Tile.ConradMartens)
      expect(rules.material(MaterialType.Theory).location(LocationType.TheorySpace).player(me).getItem()!.id).toBe(Theory.Instinct)
      expect(rules.material(MaterialType.Theory).location(LocationType.TheoryDisplay).id(Theory.VariationUnderNature)).toHaveLength(1)
      expect(rules.material(MaterialType.Theory).location(LocationType.TheoryDisplay)).toHaveLength(3)
      expect(rules.material(MaterialType.Theory).getItems().length).toBe(28)
      expect(rules.material(MaterialType.DarwinToken).getItem()!.location.player).toBe(me)
    }
  })

  it('is played to its end whatever the tiles dealt, and the game goes on with the turn of the opponent', () => {
    for (let i = 0; i < 40; i++) {
      const rules = playScript()
      expect(rules.game.rule).toMatchObject({ id: RuleId.Study, player: opponent })
      expect(rules.material(MaterialType.Tile).player(me)).toHaveLength(4)
      expect(rules.material(MaterialType.Tile).player(opponent)).toHaveLength(3)
      expect(rules.getLegalMoves(opponent).length).toBeGreaterThan(0)
    }
  })

  it('gives me what its texts say', () => {
    for (let i = 0; i < 20; i++) {
      const spaces: Record<string, number | undefined> = {}
      const rules = playScript((rules) => {
        const key = `${rules.game.rule?.player}-${rules.game.rule?.id}-${new NotebookHelper(rules.game, me).animals.length}`
        spaces[key] ??= beagleSpace(rules)
      })
      // The Beagle faces the middle row for the Lion, then is sailed to the bottom row for the Red Kangaroo
      expect(spaces[`${me}-${RuleId.Study}-1`]).toBe(4)
      expect(spaces[`${me}-${RuleId.Study}-2`]).toBe(8)
      const notebook = new NotebookHelper(rules.game, me)
      const score = new ScoreHelper(rules.game, me)
      expect(notebook.compassCount).toBe(2)
      expect(notebook.hasDarwinToken).toBe(true)
      expect(notebook.guides).toHaveLength(1)
      expect(notebook.theories.getItems<Theory>().map((item) => item.id).sort()).toEqual([Theory.VariationUnderNature, Theory.Instinct].sort())
      // Conrad Martens and 2 Compasses: 2 VP of Chart; Instinct: Koala and Kangaroo; Variation under nature: 3 Mammals
      expect(score.chart).toBe(2)
      expect(score.theoriesScore).toBe(5)
    }
  })
})
