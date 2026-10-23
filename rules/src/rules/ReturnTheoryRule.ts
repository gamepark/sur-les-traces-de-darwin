import { isMoveItem, ItemMove, PlayerTurnRule } from '@gamepark/rules-api'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { PlayerColor } from '../PlayerColor'
import { NotebookHelper } from './helpers/NotebookHelper'
import { RuleId } from './RuleId'

/** Rulebook p. 10: with a 7th Theory, return one of them (possibly the new one) to the bottom of the draw pile */
export class ReturnTheoryRule extends PlayerTurnRule<PlayerColor, MaterialType, LocationType> {
  getPlayerMoves() {
    return new NotebookHelper(this.game, this.player).theories.moveItems({ type: LocationType.TheoryDeck, x: 0 })
  }

  afterItemMove(move: ItemMove) {
    if (isMoveItem(move) && move.itemType === MaterialType.Theory) {
      return [this.startRule(RuleId.Voyage)]
    }
    return []
  }
}
