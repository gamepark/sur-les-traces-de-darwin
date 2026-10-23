import { isMoveItem, ItemMove, MaterialMove, PlayerTurnRule } from '@gamepark/rules-api'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { PlayerColor } from '../PlayerColor'
import { MAX_THEORIES, NotebookHelper } from './helpers/NotebookHelper'
import { RuleId } from './RuleId'

export const THEORY_DISPLAY_SIZE = 3

/**
 * Rulebook p. 10: take a Theory among the 3 on display or from the top of the draw pile, then refill the display.
 * Nothing happens when there is no Theory left.
 */
export class DevelopTheoryRule extends PlayerTurnRule<PlayerColor, MaterialType, LocationType> {
  onRuleStart() {
    if (this.getPlayerMoves().length === 0) return [this.startRule(RuleId.Voyage)]
    return []
  }

  get deck() {
    return this.material(MaterialType.Theory).location(LocationType.TheoryDeck).deck()
  }

  get display() {
    return this.material(MaterialType.Theory).location(LocationType.TheoryDisplay)
  }

  getPlayerMoves() {
    const destination = { type: LocationType.TheorySpace, player: this.player }
    return [...this.display.moveItems(destination), ...this.deck.limit(1).moveItems(destination)]
  }

  afterItemMove(move: ItemMove): MaterialMove[] {
    if (!isMoveItem(move) || move.itemType !== MaterialType.Theory || move.location.type !== LocationType.TheorySpace) return []
    const moves: MaterialMove[] = []
    const deck = this.deck
    for (let x = 0; x < THEORY_DISPLAY_SIZE && deck.length > 0; x++) {
      if (!this.display.location((location) => location.x === x).length) {
        moves.push(deck.dealOne({ type: LocationType.TheoryDisplay, x }))
      }
    }
    const theories = new NotebookHelper(this.game, this.player).theories.length
    moves.push(this.startRule(theories > MAX_THEORIES ? RuleId.ReturnTheory : RuleId.Voyage))
    return moves
  }
}
