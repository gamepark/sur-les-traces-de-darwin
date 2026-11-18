import { HidingStrategy, MaterialGame, MaterialMove, MaterialRulesPart } from '@gamepark/rules-api'
import { LocationType } from '../../material/LocationType'
import { MaterialType } from '../../material/MaterialType'
import { PlayerColor } from '../../PlayerColor'
import { Bonus } from '../Bonus'
import { Memory } from '../Memory'

/** Send a correspondence (rules p. 6): 2 Envelopes for a Character, 3 for an Animal */
export const CHARACTER_COST = 2
export const ANIMAL_COST = 3
export const ENVELOPES = 18
export const EXPANSION_COMPASSES = 6
export const DARWIN_SPACES = 4

/** The two piles of Characters, and of Animals (location.id) */
export const englandPiles = [1, 2]

export const correspondenceCost = (pile: LocationType) => (pile === LocationType.EnglandCharacterPile ? CHARACTER_COST : ANIMAL_COST)

/** A tile face down under the top of a pile of the England board (rotation) is known by no one */
export const hideItemIdFaceDown: HidingStrategy = (item) => (item.location.rotation ? ['id'] : [])

/** The bonus of each space of the Darwin token, clockwise from the starting space (rules p. 5) */
export const DarwinSpaceBonuses: Bonus[][] = [
  [Bonus.Correspondence, Bonus.Correspondence],
  [Bonus.Classification],
  [Bonus.Correspondence],
  [Bonus.Correspondence, Bonus.Classification]
]

/** The England board of the Correspondances expansion */
export class EnglandHelper extends MaterialRulesPart<PlayerColor, MaterialType, LocationType> {
  constructor(game: MaterialGame<PlayerColor, MaterialType, LocationType>) {
    super(game)
  }

  get isPlayed() {
    return !!this.remind(Memory.Correspondences)
  }

  pile(type: LocationType, id: number) {
    return this.material(MaterialType.Tile)
      .location((location) => location.type === type && location.id === id)
      .deck()
  }

  /** The tiles on top of the two piles of a kind, the only ones that can be taken */
  topTiles(type: LocationType) {
    return this.material(MaterialType.Tile).index(englandPiles.flatMap((id) => this.pile(type, id).limit(1).getIndexes()))
  }

  /**
   * The tiles under the top of a pile lie face down: one left on top by a correspondence is turned face up at the end
   * of the naturalist's turn, not at once
   */
  revealTops(): MaterialMove[] {
    if (!this.isPlayed) return []
    return [LocationType.EnglandCharacterPile, LocationType.EnglandAnimalPile].flatMap((type) =>
      this.topTiles(type)
        .filter((item) => !!item.location.rotation)
        .rotateItems(undefined)
    )
  }

  get darwin() {
    return this.material(MaterialType.DarwinToken)
  }

  envelopes(player: PlayerColor) {
    return this.material(MaterialType.Envelope).location(LocationType.EnvelopeSpace).player(player)
  }

  envelopeCount(player: PlayerColor) {
    return this.envelopes(player).getQuantity()
  }

  /** Rules p. 6: when a pile is empty, the top tile of the other pile moves there, so that there are always 2 choices */
  rebalance(): MaterialMove[] {
    const moves: MaterialMove[] = []
    for (const type of [LocationType.EnglandCharacterPile, LocationType.EnglandAnimalPile]) {
      const [first, second] = englandPiles.map((id) => this.pile(type, id))
      if (!first.length && second.length > 1) moves.push(second.dealOne({ type, id: 1 }))
      if (!second.length && first.length > 1) moves.push(first.dealOne({ type, id: 2 }))
    }
    return moves
  }
}
