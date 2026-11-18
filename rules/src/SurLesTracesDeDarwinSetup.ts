import { getEnumValues, MaterialGameSetup } from '@gamepark/rules-api'
import { shuffle } from 'es-toolkit/compat'
import { AdvancedPublication, ADVANCED_PUBLICATION_SLOTS } from './material/AdvancedPublication'
import { Classification } from './material/Classification'
import { LocationType } from './material/LocationType'
import { MaterialType } from './material/MaterialType'
import { Theory, TheoryDescriptions } from './material/Theory'
import { isCharacter, isExpansionTile, Tile } from './material/Tile'
import { PlayerColor } from './PlayerColor'
import { THEORY_DISPLAY_SIZE, TheoryPile } from './rules/DevelopTheoryRule'
import { ENVELOPES, EXPANSION_COMPASSES } from './rules/helpers/EnglandHelper'
import { BEAGLE_START } from './rules/helpers/JourneyHelper'
import { Memory } from './rules/Memory'
import { RuleId } from './rules/RuleId'
import { SurLesTracesDeDarwinOptions } from './SurLesTracesDeDarwinOptions'
import { SurLesTracesDeDarwinRules } from './SurLesTracesDeDarwinRules'

export const TILES_PER_PLAYER = 12
export const GUIDES = 10
export const COMPASSES = 15
export const PUBLICATIONS = 16
/** Correspondances: the England board holds 2 piles of 5 Characters and 2 piles of 3 Animals (rules p. 2) */
const ENGLAND_CHARACTERS = 5
const ENGLAND_ANIMALS = 3

/**
 * Rulebook p. 4-5, and Correspondances rules p. 2
 */
export class SurLesTracesDeDarwinSetup extends MaterialGameSetup<PlayerColor, MaterialType, LocationType, SurLesTracesDeDarwinOptions> {
  Rules = SurLesTracesDeDarwinRules

  setupMaterial(options: SurLesTracesDeDarwinOptions) {
    this.material(MaterialType.Beagle).createItem({ location: { type: LocationType.BeagleSpace, x: BEAGLE_START } })
    this.setupTokens(!!options.correspondences)
    if (options.correspondences) {
      this.memorize(Memory.Correspondences, true)
      const englandAnimals = this.setupEngland()
      this.setupTiles(getEnumValues(Tile).filter((tile) => !isCharacter(tile) && !englandAnimals.includes(tile)))
    } else {
      this.setupTiles(getEnumValues(Tile).filter((tile) => !isExpansionTile(tile)))
    }
    this.setupTheories()
  }

  /** 12 tiles per naturalist in the draw pile, 9 more face up on the Journey board; the others stay in the box */
  setupTiles(available: Tile[]) {
    const tiles = shuffle(available).slice(0, TILES_PER_PLAYER * this.players.length + 9)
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

  /** Each naturalist starts with a Guide; the first player has the Darwin token, or it starts on the England board */
  setupTokens(correspondences: boolean) {
    this.material(MaterialType.Guide).createItems(Array.from({ length: GUIDES }, (_, i) => ({ id: i + 1, location: { type: LocationType.GuideSupply } })))
    const compasses = COMPASSES + (correspondences ? EXPANSION_COMPASSES : 0)
    this.material(MaterialType.Compass).createItem({ quantity: compasses, location: { type: LocationType.CompassSupply } })
    this.material(MaterialType.Publication).createItems(
      Array.from({ length: PUBLICATIONS }, (_, i) => ({ id: i + 1, location: { type: LocationType.PublicationSupply } }))
    )
    // Each Publication has its own illustration: a naturalist writes the one on top of a shuffled pile
    this.material(MaterialType.Publication).shuffle()
    const guides = this.material(MaterialType.Guide).deck()
    for (const player of this.players) {
      guides.dealOne({ type: LocationType.GuideSpace, player })
    }
    this.material(MaterialType.DarwinToken).createItem({
      location: correspondences ? { type: LocationType.DarwinSpace, x: 0 } : { type: LocationType.DarwinTokenSpace, player: this.players[0] }
    })
  }

  /**
   * Correspondances rules p. 2: the 10 Characters in 2 face-up piles, 6 Animals in 2 face-up piles, 8 of the 9 advanced
   * Publications at random, the Envelopes and the Classifications in the bag. Returns the animals of the piles.
   * Only the tile on top of a pile shows, as at the table: the tiles under it lie face down (rotation), see
   * EnglandHelper.revealTops.
   */
  setupEngland(): Tile[] {
    const characters = shuffle(getEnumValues(Tile).filter(isCharacter))
    characters.forEach((id, index) => this.createPileTile(id, LocationType.EnglandCharacterPile, index, ENGLAND_CHARACTERS))
    const animals = shuffle(getEnumValues(Tile).filter((tile) => !isCharacter(tile))).slice(0, 2 * ENGLAND_ANIMALS)
    animals.forEach((id, index) => this.createPileTile(id, LocationType.EnglandAnimalPile, index, ENGLAND_ANIMALS))
    shuffle(getEnumValues(AdvancedPublication))
      .slice(0, ADVANCED_PUBLICATION_SLOTS)
      .forEach((id, x) => this.material(MaterialType.AdvancedPublication).createItem({ id, location: { type: LocationType.AdvancedPublicationSlot, x } }))
    this.material(MaterialType.Envelope).createItem({ quantity: ENVELOPES, location: { type: LocationType.EnvelopeSupply } })
    this.material(MaterialType.Classification).createItems(
      getEnumValues(Classification).map((id) => ({ id, location: { type: LocationType.ClassificationBag } }))
    )
    this.material(MaterialType.Classification).shuffle()
    return animals
  }

  /** The index-th tile of 2 piles of the given size: the last one of a pile is laid on top, face up */
  createPileTile(id: Tile, type: LocationType, index: number, size: number) {
    const onTop = index % size === size - 1
    this.material(MaterialType.Tile).createItem({ id, location: { type, id: index < size ? 1 : 2, rotation: onTop ? undefined : true } })
  }

  start() {
    this.startPlayerTurn(RuleId.Study, this.players[0])
  }
}
