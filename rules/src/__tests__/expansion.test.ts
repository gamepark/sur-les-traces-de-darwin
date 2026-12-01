import { isCustomMove, isMoveItemType, MaterialMove } from '@gamepark/rules-api'
import { describe, expect, it } from 'vitest'
import { AdvancedPublication, AdvancedPublicationDescriptions } from '../material/AdvancedPublication'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { isCharacter, Tile, TileDescriptions } from '../material/Tile'
import { PlayerColor } from '../PlayerColor'
import { EnglandHelper } from '../rules/helpers/EnglandHelper'
import { NotebookHelper } from '../rules/helpers/NotebookHelper'
import { ScoreHelper } from '../rules/helpers/ScoreHelper'
import { Memory } from '../rules/Memory'
import { RuleId } from '../rules/RuleId'
import { SurLesTracesDeDarwinRules } from '../SurLesTracesDeDarwinRules'
import { newGame, playMove, playRandomGame } from './utils'

const { Blue } = PlayerColor

const newRules = (players = 2) => new SurLesTracesDeDarwinRules(newGame(players, true))

/** The tile facing the Beagle at its start (above the middle column), nearest first, becomes the given one */
const putFacing = (rules: SurLesTracesDeDarwinRules, tile: Tile, y = 0) => {
  const item = rules.material(MaterialType.Tile).location(LocationType.JourneySpace).location((l) => l.x === 1 && l.y === y).getItem()!
  item.id = tile
  return rules.material(MaterialType.Tile).location(LocationType.JourneySpace).location((l) => l.x === 1 && l.y === y).getIndex()
}

const takeTile = (rules: SurLesTracesDeDarwinRules, index: number) =>
  playMove(rules, rules.getLegalMoves(Blue).filter(isMoveItemType(MaterialType.Tile)).find((move) => move.itemIndex === index)!)

/** Plays the first legal move until the rule changes away from the optional steps (Theory, Correspondence) */
const finishTurn = (rules: SurLesTracesDeDarwinRules) => {
  while (rules.game.rule?.player === Blue && rules.game.rule.id !== RuleId.Study) {
    const moves = rules.getLegalMoves(Blue)
    playMove(rules, moves.find(isCustomMove) ?? moves[0])
  }
}

const giveEnvelopes = (rules: SurLesTracesDeDarwinRules, quantity: number) =>
  playMove(rules, rules.material(MaterialType.Envelope).createItem({ location: { type: LocationType.EnvelopeSpace, player: Blue }, quantity }))

describe('Correspondances setup', () => {
  it.each([2, 3, 4, 5])('%i players', (players) => {
    const rules = newRules(players)
    const tiles = rules.material(MaterialType.Tile)
    expect(tiles.location(LocationType.EnglandCharacterPile).locationId(1)).toHaveLength(5)
    expect(tiles.location(LocationType.EnglandCharacterPile).locationId(2)).toHaveLength(5)
    expect(tiles.location(LocationType.EnglandAnimalPile).locationId(1)).toHaveLength(3)
    expect(tiles.location(LocationType.EnglandAnimalPile).locationId(2)).toHaveLength(3)
    expect(tiles.location(LocationType.TileDeck)).toHaveLength(12 * players)
    expect(tiles.location((l) => l.type === LocationType.TileDeck || l.type === LocationType.JourneySpace).getItems<Tile>().some((item) => isCharacter(item.id))).toBe(false)
    expect(new Set(tiles.getItems().map((item) => item.id)).size).toBe(tiles.length)
    expect(rules.material(MaterialType.DarwinToken).getItem()!.location).toMatchObject({ type: LocationType.DarwinSpace, x: 0 })
    expect(rules.material(MaterialType.Publication).location(LocationType.AdvancedPublicationSlot)).toHaveLength(8)
    expect(rules.material(MaterialType.Classification).location(LocationType.ClassificationBag)).toHaveLength(17)
    // Unlimited supplies: no Envelope nor Compass in the state until one is taken
    expect(rules.material(MaterialType.Envelope).getQuantity()).toBe(0)
    expect(rules.material(MaterialType.Compass).getQuantity()).toBe(0)
  })

  it('the bag hides the Classifications', () => {
    const rules = newRules()
    const view = rules.getView(Blue)
    expect(view.items[MaterialType.Classification]!.every((item) => item.id === undefined)).toBe(true)
  })
})

describe('Correspondance bonuses', () => {
  it('a Correspondence icon gives an Envelope; without enough to pay, the turn ends', () => {
    const rules = newRules()
    takeTile(rules, putFacing(rules, Tile.ChileanFlamingo))
    expect(new EnglandHelper(rules.game).envelopeCount(Blue)).toBe(1)
    expect(rules.game.rule).toMatchObject({ id: RuleId.Study, player: PlayerColor.Green })
  })

  it('a crown moves the Darwin token and gives the bonus of its new space: a Classification', () => {
    const rules = newRules()
    takeTile(rules, putFacing(rules, Tile.TimberRattlesnake))
    expect(rules.material(MaterialType.DarwinToken).getItem()!.location.x).toBe(1)
    const token = rules.material(MaterialType.Classification).location(LocationType.ClassificationSpace).player(Blue)
    expect(token).toHaveLength(1)
    expect(rules.material(MaterialType.Classification).location(LocationType.ClassificationBag)).toHaveLength(16)
    expect(new NotebookHelper(rules.game, Blue).guides).toHaveLength(2)
  })

  it('a Classification on a space already studied is validated at once, else when a tile comes', () => {
    const rules = newRules()
    takeTile(rules, putFacing(rules, Tile.TitanBeetle))
    const token = rules.material(MaterialType.Classification).location(LocationType.ClassificationSpace).player(Blue).getItem()!
    const studied = token.location.x === 0 && token.location.y === 3
    expect(!!token.location.rotation).toBe(studied)
    expect(new ScoreHelper(rules.game, Blue).classificationsScore).toBe(studied ? 2 : 0)
  })
})

describe('Send a correspondence', () => {
  it('3 Envelopes for an Animal of England, once per turn, before taking a tile', () => {
    const rules = newRules()
    giveEnvelopes(rules, 3)
    const england = new EnglandHelper(rules.game)
    const animals = rules
      .getLegalMoves(Blue)
      .filter(isMoveItemType(MaterialType.Tile))
      .filter((move) => rules.material(MaterialType.Tile).getItem(move.itemIndex).location.type === LocationType.EnglandAnimalPile)
    expect(animals).toHaveLength(2)
    const animal = rules.material(MaterialType.Tile).getItem<Tile>(animals[0].itemIndex).id
    playMove(rules, animals[0])
    // The animal may itself bring an Envelope
    expect(england.envelopeCount(Blue)).toBe(TileDescriptions[animal].correspondence ?? 0)
    expect(rules.remind(Memory.CorrespondenceSent)).toBe(true)
    expect(rules.game.rule).toMatchObject({ id: RuleId.Study, player: Blue })
    expect(
      rules.getLegalMoves(Blue).some(
        (move) => isMoveItemType(MaterialType.Tile)(move) && rules.material(MaterialType.Tile).getItem(move.itemIndex).location.type === LocationType.EnglandAnimalPile
      )
    ).toBe(false)
  })

  it('2 Envelopes for a Character, after the Beagle sailed', () => {
    const rules = newRules()
    giveEnvelopes(rules, 2)
    takeTile(rules, putFacing(rules, Tile.GiantPanda))
    expect(rules.game.rule).toMatchObject({ id: RuleId.Correspondence, player: Blue })
    const characters = rules.getLegalMoves(Blue).filter(isMoveItemType(MaterialType.Tile))
    expect(characters).toHaveLength(2)
    playMove(rules, characters[0])
    finishTurn(rules)
    expect(new NotebookHelper(rules.game, Blue).characters).toHaveLength(1)
    expect(rules.game.rule).toMatchObject({ id: RuleId.Study, player: PlayerColor.Green })
  })

  it('an empty pile of England takes the top tile of the other one', () => {
    const rules = newRules()
    const england = new EnglandHelper(rules.game)
    const pile = england.pile(LocationType.EnglandAnimalPile, 1)
    for (const index of pile.getIndexes().slice(0, 2)) {
      rules.material(MaterialType.Tile).getItem(index).location = { type: LocationType.Notebook }
    }
    giveEnvelopes(rules, 3)
    const last = england.pile(LocationType.EnglandAnimalPile, 1).getIndex()
    playMove(rules, rules.getLegalMoves(Blue).filter(isMoveItemType(MaterialType.Tile)).find((move: MaterialMove) => isMoveItemType(MaterialType.Tile)(move) && move.itemIndex === last)!)
    finishTurn(rules)
    expect(england.pile(LocationType.EnglandAnimalPile, 1)).toHaveLength(1)
    expect(england.pile(LocationType.EnglandAnimalPile, 2)).toHaveLength(2)
  })
})

describe('Face-down tiles of the England piles', () => {
  const faceUp = (rules: SurLesTracesDeDarwinRules, type: LocationType, id: number) =>
    new EnglandHelper(rules.game)
      .pile(type, id)
      .getItems()
      .map((item) => !item.location.rotation)

  it('only the top tile of each pile is face up, and no one knows the others', () => {
    const rules = newRules()
    for (const type of [LocationType.EnglandCharacterPile, LocationType.EnglandAnimalPile]) {
      for (const id of [1, 2]) {
        const [top, ...under] = faceUp(rules, type, id)
        expect(top).toBe(true)
        expect(under.every((up) => !up)).toBe(true)
      }
    }
    const view = new SurLesTracesDeDarwinRules(JSON.parse(JSON.stringify(rules.game))).getView(Blue)
    const pileTiles = new SurLesTracesDeDarwinRules(view).material(MaterialType.Tile).location(LocationType.EnglandCharacterPile)
    expect(pileTiles.getItems().filter((item) => item.id !== undefined)).toHaveLength(2)
  })

  it('the tile left on top by a correspondence is turned face up at the end of the turn', () => {
    const rules = newRules()
    giveEnvelopes(rules, 2)
    takeTile(rules, putFacing(rules, Tile.GiantPanda))
    const character = rules.getLegalMoves(Blue).filter(isMoveItemType(MaterialType.Tile))[0]
    const pile = rules.material(MaterialType.Tile).getItem(character.itemIndex).location.id as number
    playMove(rules, character)
    if (rules.game.rule?.player === Blue) {
      expect(faceUp(rules, LocationType.EnglandCharacterPile, pile)[0]).toBe(false)
    }
    finishTurn(rules)
    expect(rules.game.rule).toMatchObject({ id: RuleId.Study, player: PlayerColor.Green })
    expect(faceUp(rules, LocationType.EnglandCharacterPile, pile)).toEqual([true, false, false, false])
  })
})

describe('Advanced Publications', () => {
  it('the first to complete an animal class takes its advanced Publication and its bonus', () => {
    const rules = newRules()
    for (const x of [0, 2, 3]) {
      playMove(rules, rules.material(MaterialType.Tile).createItem({ id: Tile.HyacinthMacaw, location: { type: LocationType.AnimalSpace, player: Blue, x, y: 0, z: 0 } }))
    }
    const advanced = rules.material(MaterialType.Publication).location((l) => l.type === LocationType.AdvancedPublicationSlot && l.x === 0).getItem<AdvancedPublication>()!
    takeTile(rules, putFacing(rules, Tile.GreyParrot))
    finishTurn(rules)
    const notebook = new NotebookHelper(rules.game, Blue)
    expect(notebook.advancedPublications.getItems().map((item) => item.id)).toEqual([advanced.id])
    // The advanced Publication is the only Publication of the notebook: no regular one is written instead
    expect(notebook.publications).toHaveLength(1)
    expect(new ScoreHelper(rules.game, Blue).publicationsScore).toBe(AdvancedPublicationDescriptions[advanced.id].vp)
  })
})

describe('Random games with Correspondances', () => {
  it.each([2, 3, 4, 5])('%i players: the games end, every naturalist placed at least 12 tiles', (players) => {
    for (let i = 0; i < 20; i++) {
      const rules = playRandomGame(players, undefined, true)
      for (const player of rules.players) {
        expect(rules.material(MaterialType.Tile).player(player).length).toBeGreaterThanOrEqual(12)
      }
    }
  })
})
