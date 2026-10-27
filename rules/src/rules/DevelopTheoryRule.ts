import { isMoveItem, ItemMove, MaterialMove, PlayerTurnRule } from '@gamepark/rules-api'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { PlayerColor } from '../PlayerColor'
import { MAX_THEORIES, NotebookHelper } from './helpers/NotebookHelper'
import { RuleId } from './RuleId'

export const THEORY_DISPLAY_SIZE = 3

/** The two face-down Theory draw piles of the Journey board (location.id of TheoryDeck) */
export enum TheoryPile {
  First = 1,
  Second
}

export const theoryPiles = [TheoryPile.First, TheoryPile.Second]

/**
 * Rulebook p. 10: take a Theory among the 3 on display or from the top of any draw pile, then refill the display from
 * a draw pile (the fuller one). Nothing happens when there is no Theory left.
 */
export class DevelopTheoryRule extends PlayerTurnRule<PlayerColor, MaterialType, LocationType> {
  onRuleStart() {
    if (this.getPlayerMoves().length === 0) return [this.startRule(RuleId.Voyage)]
    return []
  }

  pile(pile: TheoryPile) {
    return this.material(MaterialType.Theory).location((location) => location.type === LocationType.TheoryDeck && location.id === pile).deck()
  }

  /** The draw pile the display is refilled from: the fuller one */
  get refillPile() {
    const [first, second] = theoryPiles.map((pile) => this.pile(pile))
    return second.length > first.length ? second : first
  }

  get display() {
    return this.material(MaterialType.Theory).location(LocationType.TheoryDisplay)
  }

  getPlayerMoves() {
    const destination = { type: LocationType.TheorySpace, player: this.player }
    return [...this.display.moveItems(destination), ...theoryPiles.flatMap((pile) => this.pile(pile).limit(1).moveItems(destination))]
  }

  afterItemMove(move: ItemMove): MaterialMove[] {
    if (!isMoveItem(move) || move.itemType !== MaterialType.Theory || move.location.type !== LocationType.TheorySpace) return []
    const moves: MaterialMove[] = []
    for (let x = 0; x < THEORY_DISPLAY_SIZE; x++) {
      const deck = this.refillPile
      if (deck.length > 0 && !this.display.location((location) => location.x === x).length) {
        moves.push(deck.dealOne({ type: LocationType.TheoryDisplay, x }))
      }
    }
    const theories = new NotebookHelper(this.game, this.player).theories.length
    moves.push(this.startRule(theories > MAX_THEORIES ? RuleId.ReturnTheory : RuleId.Voyage))
    return moves
  }
}
