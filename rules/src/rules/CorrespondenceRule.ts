import { isCustomMoveType, isMoveItem, ItemMove, MaterialMove } from '@gamepark/rules-api'
import { CustomMoveType } from './CustomMoveType'
import { NaturalistTurnRule } from './NaturalistTurnRule'
import { RuleId } from './RuleId'

/**
 * Correspondances rules p. 6: once the Beagle sailed, a naturalist who did not send a correspondence this turn may still
 * send one, or end the turn. Without the expansion, or without the Envelopes to pay, the turn ends at once.
 */
export class CorrespondenceRule extends NaturalistTurnRule {
  onRuleStart() {
    if (!this.getCorrespondenceMoves().length) return [this.startRule(RuleId.EndTurn)]
    return []
  }

  getPlayerMoves() {
    return [...this.getCorrespondenceMoves(), this.customMove(CustomMoveType.Pass)]
  }

  afterItemMove(move: ItemMove) {
    if (isMoveItem(move) && this.isTileToNotebook(move)) {
      return this.placeTile(move.itemIndex, RuleId.EndTurn)
    }
    return []
  }

  onCustomMove(move: MaterialMove) {
    if (isCustomMoveType(CustomMoveType.Pass)(move)) return [this.startRule(RuleId.EndTurn)]
    return []
  }
}
