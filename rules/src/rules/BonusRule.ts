import { isMoveItem, ItemMove, MaterialMove, PlayerTurnRule } from '@gamepark/rules-api'
import { Classification } from '../material/Classification'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { PlayerColor } from '../PlayerColor'
import { Bonus } from './Bonus'
import { BonusHelper } from './helpers/BonusHelper'
import { DARWIN_SPACES, DarwinSpaceBonuses, EnglandHelper } from './helpers/EnglandHelper'
import { Memory } from './Memory'
import { RuleId } from './RuleId'

/**
 * The immediate bonuses queued by a tile, resolved one at a time, each on the state left by the previous ones. Those
 * that ask a choice (a Theory, the swap of Emma Darwin) go through their own rule, which comes back here.
 */
export class BonusRule extends PlayerTurnRule<PlayerColor, MaterialType, LocationType> {
  onRuleStart(): MaterialMove[] {
    const [bonus, ...rest] = this.remind<Bonus[]>(Memory.Bonuses) ?? []
    if (bonus === undefined) {
      const after = this.remind<RuleId>(Memory.AfterBonuses)
      this.forget(Memory.Bonuses)
      this.forget(Memory.AfterBonuses)
      return [this.startRule(after)]
    }
    this.memorize(Memory.Bonuses, rest)
    return this.resolvers[bonus]()
  }

  get helper() {
    return new BonusHelper(this.game, this.player)
  }

  next() {
    return this.startRule(RuleId.Bonus)
  }

  resolvers: Record<Bonus, () => MaterialMove[]> = {
    [Bonus.Guide]: () => [...this.helper.hireGuides(1), this.next()],
    [Bonus.Survey]: () => [...this.helper.survey(), this.next()],
    [Bonus.DarwinToken]: () => [...this.helper.takeDarwinToken(), this.next()],
    [Bonus.Publication]: () => [...this.helper.writePublication(), this.next()],
    [Bonus.Theory]: () => [this.startRule(RuleId.DevelopTheory)],
    [Bonus.Correspondence]: () => [...this.helper.takeEnvelope(), this.next()],
    [Bonus.Classification]: () => this.drawClassification(),
    [Bonus.MoveDarwin]: () => this.moveDarwin(),
    [Bonus.SwapTheory]: () => [this.startRule(RuleId.SwapTheory)]
  }

  /**
   * The token drawn is first shown on the notebook: its identity, hidden in the bag, is revealed by this move, so that
   * its space can be known (afterItemMove)
   */
  drawClassification(): MaterialMove[] {
    const bag = this.material(MaterialType.Classification).location(LocationType.ClassificationBag).deck()
    if (!bag.length) return [this.next()]
    return [bag.dealOne({ type: LocationType.ClassificationDraw, player: this.player })]
  }

  /** The Darwin token moves to the next space, clockwise, and its bonus comes first */
  moveDarwin(): MaterialMove[] {
    const darwin = new EnglandHelper(this.game).darwin
    const space = (darwin.getItem()!.location.x! + 1) % DARWIN_SPACES
    this.memorize(Memory.Bonuses, [...DarwinSpaceBonuses[space], ...this.remind<Bonus[]>(Memory.Bonuses)])
    return [darwin.moveItem({ type: LocationType.DarwinSpace, x: space }), this.next()]
  }

  afterItemMove(move: ItemMove) {
    if (isMoveItem(move) && move.itemType === MaterialType.Classification && move.location.type === LocationType.ClassificationDraw) {
      const token = this.material(MaterialType.Classification).index(move.itemIndex)
      return [token.moveItem(this.helper.placeClassification(token.getItem<Classification>()!.id)), this.next()]
    }
    return []
  }
}
