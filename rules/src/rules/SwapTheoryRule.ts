import { isCustomMoveType, isMoveItem, ItemMove, MaterialMove, PlayerTurnRule } from '@gamepark/rules-api'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { PlayerColor } from '../PlayerColor'
import { CustomMoveType } from './CustomMoveType'
import { NotebookHelper } from './helpers/NotebookHelper'
import { Memory } from './Memory'
import { RuleId } from './RuleId'

/**
 * Emma Darwin (Correspondances rules p. 8): the naturalist may swap one of their Theories with one of the 3 on display.
 * They take one on display, then put one of theirs in its place.
 */
export class SwapTheoryRule extends PlayerTurnRule<PlayerColor, MaterialType, LocationType> {
  onRuleStart() {
    if (!this.display.length || !this.theories.length) return [this.startRule(RuleId.Bonus)]
    return []
  }

  get display() {
    return this.material(MaterialType.Theory).location(LocationType.TheoryDisplay)
  }

  get theories() {
    return new NotebookHelper(this.game, this.player).theories
  }

  getPlayerMoves() {
    const slot = this.remind<number>(Memory.SwapSlot)
    if (slot === undefined) {
      return [...this.display.moveItems({ type: LocationType.TheorySpace, player: this.player }), this.customMove(CustomMoveType.Pass)]
    }
    const taken = this.remind<number>(Memory.SwapTaken)
    return this.theories.index((index) => index !== taken).moveItems({ type: LocationType.TheoryDisplay, x: slot })
  }

  beforeItemMove(move: ItemMove) {
    if (isMoveItem(move) && move.itemType === MaterialType.Theory && move.location.type === LocationType.TheorySpace) {
      this.memorize(Memory.SwapSlot, this.material(MaterialType.Theory).getItem(move.itemIndex).location.x)
      this.memorize(Memory.SwapTaken, move.itemIndex)
    }
    return []
  }

  afterItemMove(move: ItemMove) {
    if (isMoveItem(move) && move.itemType === MaterialType.Theory && move.location.type === LocationType.TheoryDisplay) {
      this.forget(Memory.SwapSlot)
      this.forget(Memory.SwapTaken)
      return [this.startRule(RuleId.Bonus)]
    }
    return []
  }

  onCustomMove(move: MaterialMove) {
    if (isCustomMoveType(CustomMoveType.Pass)(move)) return [this.startRule(RuleId.Bonus)]
    return []
  }
}
