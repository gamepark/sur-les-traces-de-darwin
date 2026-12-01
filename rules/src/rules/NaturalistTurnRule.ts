import { isMoveItem, ItemMove, Location, MaterialMove, PlayerTurnRule } from '@gamepark/rules-api'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { Tile } from '../material/Tile'
import { PlayerColor } from '../PlayerColor'
import { Bonus } from './Bonus'
import { BonusHelper } from './helpers/BonusHelper'
import { ANIMAL_COST, CHARACTER_COST, correspondenceCost, EnglandHelper } from './helpers/EnglandHelper'
import { NotebookHelper } from './helpers/NotebookHelper'
import { Memory } from './Memory'
import { RuleId } from './RuleId'

const englandPileTypes: LocationType[] = [LocationType.EnglandCharacterPile, LocationType.EnglandAnimalPile]

/**
 * The steps of a naturalist's turn where a tile may land in the notebook: from the Journey board (Study) or from the
 * England board, by sending a correspondence (Correspondances rules p. 6: once per turn, before or after the Beagle
 * sails).
 */
export abstract class NaturalistTurnRule extends PlayerTurnRule<PlayerColor, MaterialType, LocationType> {
  get notebook() {
    return new NotebookHelper(this.game, this.player)
  }

  /** Obtain the support of a Character (2 Envelopes, 3 Characters at most) or zoological documentation (3 Envelopes) */
  getCorrespondenceMoves(): MaterialMove[] {
    const england = new EnglandHelper(this.game)
    if (!england.isPlayed || this.remind(Memory.CorrespondenceSent)) return []
    const envelopes = england.envelopeCount(this.player)
    const notebook = this.notebook
    const moves: MaterialMove[] = []
    if (envelopes >= CHARACTER_COST && notebook.canTakeCharacter) {
      moves.push(...england.topTiles(LocationType.EnglandCharacterPile).moveItems<Tile>((item) => notebook.tileDestination(item.id)))
    }
    if (envelopes >= ANIMAL_COST) {
      moves.push(...england.topTiles(LocationType.EnglandAnimalPile).moveItems<Tile>((item) => notebook.tileDestination(item.id)))
    }
    return moves
  }

  isTileToNotebook(move: ItemMove) {
    return isMoveItem(move) && move.itemType === MaterialType.Tile && move.location.player === this.player
  }

  /** A tile taken from the England board: the Envelopes are paid, back to their unlimited supply (deleted) */
  beforeItemMove(move: ItemMove): MaterialMove[] {
    if (!this.isTileToNotebook(move) || !isMoveItem(move)) return []
    const from: Location = this.material(MaterialType.Tile).getItem(move.itemIndex).location
    if (!englandPileTypes.includes(from.type)) return this.beforeJourneyTile(move.itemIndex)
    this.memorize(Memory.CorrespondenceSent, true)
    return [new EnglandHelper(this.game).envelopes(this.player).deleteItem(correspondenceCost(from.type))]
  }

  beforeJourneyTile(_index: number): MaterialMove[] {
    return []
  }

  /** The tile is placed: its piles of England rebalanced, the Publications written, then its bonuses one at a time */
  placeTile(index: number, after: RuleId): MaterialMove[] {
    const { moves, bonuses } = new BonusHelper(this.game, this.player).resolveTile(index)
    return [...new EnglandHelper(this.game).rebalance(), ...moves, ...this.startBonuses(bonuses, after)]
  }

  startBonuses(bonuses: Bonus[], after: RuleId): MaterialMove[] {
    this.memorize(Memory.Bonuses, bonuses)
    this.memorize(Memory.AfterBonuses, after)
    return [this.startRule(RuleId.Bonus)]
  }
}
