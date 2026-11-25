import { isMoveItemsAtOnce, isMoveItemType, isShuffleItemType, ItemMove, MaterialMove, PlayerTurnRule } from '@gamepark/rules-api'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { PlayerColor } from '../PlayerColor'
import { BEAGLE_SPACES, JourneyHelper } from './helpers/JourneyHelper'
import { RuleId } from './RuleId'

/**
 * Rulebook p. 9: the naturalist discarded a Guide (see StudyRule), and now uses it: Sail the Beagle one space forward or
 * back, or Probe the 3 tiles facing it. Probed tiles go under the draw pile, shuffled so that nobody knows their order,
 * then 3 new tiles are revealed in their place. The study goes on.
 */
export class GuideRule extends PlayerTurnRule<PlayerColor, MaterialType, LocationType> {
  getPlayerMoves(): MaterialMove[] {
    const journey = new JourneyHelper(this.game)
    const space = journey.beagleSpace
    return [
      journey.beagle.moveItem({ type: LocationType.BeagleSpace, x: (space + 1) % BEAGLE_SPACES }),
      journey.beagle.moveItem({ type: LocationType.BeagleSpace, x: (space + BEAGLE_SPACES - 1) % BEAGLE_SPACES }),
      journey.facingTiles.moveItemsAtOnce({ type: LocationType.TileDeck, x: 0 })
    ]
  }

  afterItemMove(move: ItemMove): MaterialMove[] {
    if (isMoveItemType(MaterialType.Beagle)(move)) return [this.startRule(RuleId.Study)]
    if (isMoveItemsAtOnce(move) && move.itemType === MaterialType.Tile) {
      // The probed tiles are shuffled under the pile; the new ones are dealt once the shuffle is played
      return move.indexes.length > 1 ? [this.material(MaterialType.Tile).index(move.indexes).shuffle()] : this.revealProbedTiles()
    }
    if (isShuffleItemType(MaterialType.Tile)(move)) return this.revealProbedTiles()
    return []
  }

  revealProbedTiles(): MaterialMove[] {
    const journey = new JourneyHelper(this.game)
    const deck = journey.tileDeck
    return [...journey.facingSpaces.map((space) => deck.dealOne({ type: LocationType.JourneySpace, ...space })), this.startRule(RuleId.Study)]
  }
}
