import { MaterialMove, PlayerTurnRule } from '@gamepark/rules-api'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { PlayerColor } from '../PlayerColor'
import { BEAGLE_SPACES, getFacingSpaces, JourneyHelper } from './helpers/JourneyHelper'
import { Memory } from './Memory'
import { RuleId } from './RuleId'

/**
 * Rulebook p. 8: the Beagle moves forward as many spaces as the distance of the tile taken, then a new tile fills the
 * empty space. The game ends when the last tile of the draw pile is placed on the board (p. 11).
 */
export class VoyageRule extends PlayerTurnRule<PlayerColor, MaterialType, LocationType> {
  onRuleStart() {
    const journey = new JourneyHelper(this.game)
    const moves: MaterialMove[] = []
    const beagle = (journey.beagleSpace + this.remind<number>(Memory.BeagleMoves)) % BEAGLE_SPACES
    moves.push(journey.beagle.moveItem({ type: LocationType.BeagleSpace, x: beagle }))
    const tiles = this.material(MaterialType.Tile).location(LocationType.JourneySpace)
    const empty = getAllSpaces().find((space) => !tiles.location((l) => l.x === space.x && l.y === space.y).length)
    const deck = journey.tileDeck
    if (empty && deck.length > 0) {
      moves.push(deck.dealOne({ type: LocationType.JourneySpace, ...empty }))
    }
    this.forget(Memory.GuideUsed)
    this.forget(Memory.BeagleMoves)
    if (deck.length === 0) {
      moves.push(this.endGame())
    } else {
      moves.push(this.startPlayerTurn(RuleId.Study, this.nextPlayer))
    }
    return moves
  }
}

const getAllSpaces = () => [0, 1, 2].flatMap((x) => getFacingSpaces(x))
