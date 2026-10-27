import { getEnumValues, MaterialGameSetup } from '@gamepark/rules-api'
import { shuffle } from 'es-toolkit/compat'
import { LocationType } from './material/LocationType'
import { MaterialType } from './material/MaterialType'
import { Theory, TheoryDescriptions } from './material/Theory'
import { Tile } from './material/Tile'
import { PlayerColor } from './PlayerColor'
import { THEORY_DISPLAY_SIZE, TheoryPile } from './rules/DevelopTheoryRule'
import { BEAGLE_START } from './rules/helpers/JourneyHelper'
import { RuleId } from './rules/RuleId'
import { SurLesTracesDeDarwinOptions } from './SurLesTracesDeDarwinOptions'
import { SurLesTracesDeDarwinRules } from './SurLesTracesDeDarwinRules'

export const TILES_PER_PLAYER = 12
export const GUIDES = 10
export const COMPASSES = 15
export const PUBLICATIONS = 16

/**
 * Rulebook p. 4-5
 */
export class SurLesTracesDeDarwinSetup extends MaterialGameSetup<PlayerColor, MaterialType, LocationType, SurLesTracesDeDarwinOptions> {
  Rules = SurLesTracesDeDarwinRules

  setupMaterial() {
    this.material(MaterialType.Beagle).createItem({ location: { type: LocationType.BeagleSpace, x: BEAGLE_START } })
    this.setupTokens()
    this.setupTiles()
    this.setupTheories()
  }

  /** 12 tiles per naturalist in the draw pile, 9 more face up on the Journey board; the others stay in the box */
  setupTiles() {
    const tiles = shuffle(getEnumValues(Tile)).slice(0, TILES_PER_PLAYER * this.players.length + 9)
    this.material(MaterialType.Tile).createItems(tiles.map((id) => ({ id, location: { type: LocationType.TileDeck } })))
    const deck = this.material(MaterialType.Tile).location(LocationType.TileDeck).deck()
    for (let y = 0; y < 3; y++) {
      for (let x = 0; x < 3; x++) {
        deck.dealOne({ type: LocationType.JourneySpace, x, y })
      }
    }
  }

  /** One Theory face up on each notebook, 3 on display, the others in two face-down draw piles (rulebook p. 4, 5B) */
  setupTheories() {
    this.material(MaterialType.Theory).createItems(
      getEnumValues(Theory).flatMap((id) =>
        Array.from({ length: TheoryDescriptions[id].copies }, () => ({ id, location: { type: LocationType.TheoryDeck, id: TheoryPile.First } }))
      )
    )
    this.material(MaterialType.Theory).shuffle()
    const deck = this.material(MaterialType.Theory).location(LocationType.TheoryDeck).deck()
    for (const player of this.players) {
      deck.dealOne({ type: LocationType.TheorySpace, player })
    }
    for (let x = 0; x < THEORY_DISPLAY_SIZE; x++) {
      deck.dealOne({ type: LocationType.TheoryDisplay, x })
    }
    deck.deal({ type: LocationType.TheoryDeck, id: TheoryPile.Second }, Math.floor(deck.length / 2))
  }

  /** Each naturalist starts with a Guide; the first player has the Darwin token */
  setupTokens() {
    this.material(MaterialType.Guide).createItems(Array.from({ length: GUIDES }, (_, i) => ({ id: i + 1, location: { type: LocationType.GuideSupply } })))
    this.material(MaterialType.Compass).createItem({ quantity: COMPASSES, location: { type: LocationType.CompassSupply } })
    this.material(MaterialType.Publication).createItems(
      Array.from({ length: PUBLICATIONS }, (_, i) => ({ id: i + 1, location: { type: LocationType.PublicationSupply } }))
    )
    const guides = this.material(MaterialType.Guide).deck()
    for (const player of this.players) {
      guides.dealOne({ type: LocationType.GuideSpace, player })
    }
    this.material(MaterialType.DarwinToken).createItem({ location: { type: LocationType.DarwinTokenSpace, player: this.players[0] } })
  }

  start() {
    this.startPlayerTurn(RuleId.Study, this.players[0])
  }
}
