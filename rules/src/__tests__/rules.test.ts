import { isMoveItem, isMoveItemsAtOnce, isMoveItemType, isShuffleItemType } from '@gamepark/rules-api'
import { describe, expect, it } from 'vitest'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { Tile } from '../material/Tile'
import { PlayerColor } from '../PlayerColor'
import { getFacingSpaces } from '../rules/helpers/JourneyHelper'
import { NotebookHelper } from '../rules/helpers/NotebookHelper'
import { theoryPiles } from '../rules/DevelopTheoryRule'
import { RuleId } from '../rules/RuleId'
import { SurLesTracesDeDarwinRules } from '../SurLesTracesDeDarwinRules'
import { newGame, playMove, playRandomGame } from './utils'

const discardGuide = (rules: SurLesTracesDeDarwinRules) =>
  playMove(rules, rules.getLegalMoves(rules.getActivePlayer()!).find(isMoveItemType(MaterialType.Guide))!)

describe('Journey board', () => {
  it('the Beagle faces a column from above and below, a row from the sides, the nearest tile first', () => {
    expect(getFacingSpaces(1)).toEqual([{ x: 1, y: 0 }, { x: 1, y: 1 }, { x: 1, y: 2 }])
    expect(getFacingSpaces(3)).toEqual([{ x: 2, y: 0 }, { x: 1, y: 0 }, { x: 0, y: 0 }])
    expect(getFacingSpaces(6)).toEqual([{ x: 2, y: 2 }, { x: 2, y: 1 }, { x: 2, y: 0 }])
    expect(getFacingSpaces(11)).toEqual([{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }])
  })
})

describe('Setup', () => {
  it.each([2, 3, 4, 5])('%i players', (players) => {
    const rules = new SurLesTracesDeDarwinRules(newGame(players))
    expect(rules.material(MaterialType.Tile).location(LocationType.TileDeck)).toHaveLength(12 * players)
    expect(rules.material(MaterialType.Tile).location(LocationType.JourneySpace)).toHaveLength(9)
    expect(rules.material(MaterialType.Theory).location(LocationType.TheoryDisplay)).toHaveLength(3)
    expect(rules.material(MaterialType.Theory).location(LocationType.TheorySpace)).toHaveLength(players)
    expect(rules.material(MaterialType.Guide).location(LocationType.GuideSpace)).toHaveLength(players)
    expect(rules.material(MaterialType.DarwinToken).getItem()!.location.player).toBe(PlayerColor.Blue)
    expect(rules.game.rule).toMatchObject({ id: RuleId.Study, player: PlayerColor.Blue })
  })
})

describe('Study', () => {
  it('offers the 3 facing tiles and to discard a Guide; the Guide then offers Sail both ways and Probe', () => {
    const rules = new SurLesTracesDeDarwinRules(newGame(2))
    const moves = rules.getLegalMoves(PlayerColor.Blue)
    expect(moves.filter(isMoveItemType(MaterialType.Tile))).toHaveLength(3)
    expect(moves.filter(isMoveItemType(MaterialType.Guide))).toHaveLength(1)
    expect(moves.filter(isMoveItemType(MaterialType.Beagle))).toHaveLength(0)
    discardGuide(rules)
    expect(rules.game.rule).toMatchObject({ id: RuleId.Guide, player: PlayerColor.Blue })
    const guideMoves = rules.getLegalMoves(PlayerColor.Blue)
    expect(guideMoves.filter(isMoveItemType(MaterialType.Beagle))).toHaveLength(2)
    expect(guideMoves.filter(isMoveItemsAtOnce)).toHaveLength(1)
    expect(guideMoves).toHaveLength(3)
  })

  it('the Beagle moves as far as the tile taken, a new tile fills the space, and the turn passes', () => {
    const rules = new SurLesTracesDeDarwinRules(newGame(2))
    const farthest = rules
      .getLegalMoves(PlayerColor.Blue)
      .filter(isMoveItemType(MaterialType.Tile))
      .find((move) => rules.material(MaterialType.Tile).getItem(move.itemIndex).location.y === 2)!
    playMove(rules, farthest)
    if (rules.game.rule?.id === RuleId.DevelopTheory) playMove(rules, rules.getLegalMoves(PlayerColor.Blue)[0])
    expect(rules.material(MaterialType.Beagle).getItem()!.location.x).toBe(4)
    expect(rules.material(MaterialType.Tile).location(LocationType.JourneySpace)).toHaveLength(9)
    expect(rules.game.rule).toMatchObject({ id: RuleId.Study, player: PlayerColor.Green })
  })

  it('a Guide is used for Sail, then no other guide action this turn', () => {
    const rules = new SurLesTracesDeDarwinRules(newGame(2))
    discardGuide(rules)
    playMove(rules, rules.getLegalMoves(PlayerColor.Blue).filter(isMoveItemType(MaterialType.Beagle))[0])
    expect(rules.game.rule).toMatchObject({ id: RuleId.Study, player: PlayerColor.Blue })
    expect(new NotebookHelper(rules.game, PlayerColor.Blue).guides).toHaveLength(0)
    const moves = rules.getLegalMoves(PlayerColor.Blue)
    expect(moves.every(isMoveItemType(MaterialType.Tile))).toBe(true)
  })

  it('Probe puts the 3 facing tiles at the bottom of the draw pile, shuffled, and reveals 3 new ones', () => {
    const rules = new SurLesTracesDeDarwinRules(newGame(2))
    const facing = rules.material(MaterialType.Tile).location(LocationType.JourneySpace).location((l) => l.x === 1).getItems<Tile>().map((item) => item.id)
    discardGuide(rules)
    const probe = rules.getLegalMoves(PlayerColor.Blue).find(isMoveItemsAtOnce)!
    const consequences = rules.play(probe)
    expect(consequences.filter(isShuffleItemType(MaterialType.Tile))).toHaveLength(1)
    consequences.forEach((move) => playMove(rules, move))
    const deck = rules.material(MaterialType.Tile).location(LocationType.TileDeck)
    expect(deck).toHaveLength(24)
    expect(deck.location((l) => l.x! < 3).getItems().map((item) => item.id).sort()).toEqual(facing.sort())
    expect(rules.material(MaterialType.Tile).location(LocationType.JourneySpace)).toHaveLength(9)
    expect(rules.game.rule).toMatchObject({ id: RuleId.Study, player: PlayerColor.Blue })
  })
})

describe('Random games', () => {
  it.each([2, 3, 4, 5])('%i players: every naturalist places exactly 12 tiles', (players) => {
    for (let i = 0; i < 20; i++) {
      const rules = playRandomGame(players)
      for (const player of rules.players) {
        expect(rules.material(MaterialType.Tile).player(player)).toHaveLength(12)
        const notebook = new NotebookHelper(rules.game, player)
        expect(notebook.guides.length).toBeLessThanOrEqual(2)
        expect(notebook.compassCount).toBeLessThanOrEqual(5)
        expect(notebook.theories.length).toBeLessThanOrEqual(6)
        expect(notebook.characters.length).toBeLessThanOrEqual(3)
        expect(rules.getScore(player)).toBeGreaterThan(0)
      }
      expect(rules.material(MaterialType.Tile).location(LocationType.TileDeck)).toHaveLength(0)
    }
  })

  it('a stacked animal develops a Theory and completing a row writes a Publication', () => {
    let developed = false
    let published = false
    for (let i = 0; i < 20; i++) {
      const rules = playRandomGame(3, (moves) => moves.find((move) => isMoveItem(move) && move.itemType === MaterialType.Tile) ?? moves[0])
      for (const player of rules.players) {
        const notebook = new NotebookHelper(rules.game, player)
        if (notebook.theories.length > 1) developed = true
        if (notebook.publications.length > 0) published = true
      }
    }
    expect(developed).toBe(true)
    expect(published).toBe(true)
  })
})


describe('Theory draw piles', () => {
  it('two face-down piles of nearly the same size, the top of each one can be taken', () => {
    const rules = new SurLesTracesDeDarwinRules(newGame(3))
    const piles = theoryPiles.map((pile) => rules.material(MaterialType.Theory).location((l) => l.type === LocationType.TheoryDeck && l.id === pile).length)
    expect(piles[0] - piles[1]).toBeLessThanOrEqual(1)
    expect(piles[0] + piles[1]).toBe(28 - 3 - 3)
    rules.game.rule = { id: RuleId.DevelopTheory, player: PlayerColor.Blue }
    const fromPiles = rules.getLegalMoves(PlayerColor.Blue).filter(isMoveItemType(MaterialType.Theory)).filter((move) => {
      const item = rules.material(MaterialType.Theory).getItem(move.itemIndex)
      return item.location.type === LocationType.TheoryDeck
    })
    expect(fromPiles.map((move) => rules.material(MaterialType.Theory).getItem(move.itemIndex).location.id).sort()).toEqual([1, 2])
  })
})
