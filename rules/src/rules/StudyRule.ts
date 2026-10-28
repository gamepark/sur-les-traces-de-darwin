import { isMoveItem, isMoveItemsAtOnce, ItemMove, MaterialMove } from '@gamepark/rules-api'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { isCharacter, Tile } from '../material/Tile'
import { BEAGLE_SPACES, JourneyHelper } from './helpers/JourneyHelper'
import { NotebookHelper } from './helpers/NotebookHelper'
import { Memory } from './Memory'
import { NaturalistTurnRule } from './NaturalistTurnRule'
import { RuleId } from './RuleId'

/**
 * Rulebook p. 6-9: optionally use a single Guide (Sail or Probe), then study one of the 3 animals facing the Beagle
 * or take inspiration from one of the characters facing it. With the Correspondances expansion, a correspondence may be
 * sent before (rules p. 6).
 */
export class StudyRule extends NaturalistTurnRule {
  getPlayerMoves() {
    const journey = new JourneyHelper(this.game)
    const notebook = this.notebook
    const moves: MaterialMove[] = journey.facingTiles
      .filter<Tile>((item) => !isCharacter(item.id) || notebook.canTakeCharacter)
      .moveItems<Tile>((item) => notebook.tileDestination(item.id))
    if (!this.remind(Memory.GuideUsed) && notebook.guides.length > 0) {
      const space = journey.beagleSpace
      moves.push(
        journey.beagle.moveItem({ type: LocationType.BeagleSpace, x: (space + 1) % BEAGLE_SPACES }),
        journey.beagle.moveItem({ type: LocationType.BeagleSpace, x: (space + BEAGLE_SPACES - 1) % BEAGLE_SPACES }),
        journey.facingTiles.moveItemsAtOnce({ type: LocationType.TileDeck, x: 0 })
      )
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
    if (isMoveItem(move) && move.itemType === MaterialType.Beagle) {
      return this.useGuide()
    }
    if (isMoveItemsAtOnce(move) && move.itemType === MaterialType.Tile) {
      return [...this.useGuide(), ...this.revealProbedTiles()]
    }
    if (isMoveItem(move) && this.isTileToNotebook(move)) {
      // A tile from the Journey board ends the study; one from England leaves it to be done
      return this.placeTile(move.itemIndex, this.remind(Memory.BeagleMoves) ? RuleId.Voyage : RuleId.Study)
    }
    return []
  }

  useGuide(): MaterialMove[] {
    this.memorize(Memory.GuideUsed, true)
    return [new NotebookHelper(this.game, this.player).guides.limit(1).moveItem({ type: LocationType.GuideSupply })]
  }

  revealProbedTiles() {
    const journey = new JourneyHelper(this.game)
    const deck = journey.tileDeck
    return journey.facingSpaces.map((space) => deck.dealOne({ type: LocationType.JourneySpace, ...space }))
  }
}
