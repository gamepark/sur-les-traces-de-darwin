import { isMoveItem, isMoveItemType, ItemMove, MaterialMove } from '@gamepark/rules-api'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { isCharacter, Tile } from '../material/Tile'
import { JourneyHelper } from './helpers/JourneyHelper'
import { Memory } from './Memory'
import { NaturalistTurnRule } from './NaturalistTurnRule'
import { RuleId } from './RuleId'

/**
 * Rulebook p. 6-9: optionally discard a single Guide to use it (see GuideRule), then study one of the 3 animals facing
 * the Beagle or take inspiration from one of the characters facing it. With the Correspondances expansion, a
 * correspondence may be sent before (rules p. 6).
 */
export class StudyRule extends NaturalistTurnRule {
  getPlayerMoves() {
    const journey = new JourneyHelper(this.game)
    const notebook = this.notebook
    const moves: MaterialMove[] = journey.facingTiles
      .filter<Tile>((item) => !isCharacter(item.id) || notebook.canTakeCharacter)
      .moveItems<Tile>((item) => notebook.tileDestination(item.id))
    if (!this.remind(Memory.GuideUsed)) {
      moves.push(...notebook.guides.limit(1).moveItems({ type: LocationType.GuideSupply }))
    }
    moves.push(...this.getCorrespondenceMoves())
    return moves
  }

  beforeJourneyTile(index: number) {
    const item = this.material(MaterialType.Tile).getItem(index)
    this.memorize(Memory.BeagleMoves, new JourneyHelper(this.game).getDistance(item.location.x!, item.location.y!))
    return []
  }

  afterItemMove(move: ItemMove) {
    if (isMoveItemType(MaterialType.Guide)(move) && move.location.type === LocationType.GuideSupply) {
      this.memorize(Memory.GuideUsed, this.material(MaterialType.Guide).getItem(move.itemIndex).id)
      return [this.startRule(RuleId.Guide)]
    }
    if (isMoveItem(move) && this.isTileToNotebook(move)) {
      // A tile from the Journey board ends the study; one from England leaves it to be done
      return this.placeTile(move.itemIndex, this.remind(Memory.BeagleMoves) ? RuleId.Voyage : RuleId.Study)
    }
    return []
  }
}
