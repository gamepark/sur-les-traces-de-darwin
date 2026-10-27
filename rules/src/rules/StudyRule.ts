import { isMoveItem, isMoveItemsAtOnce, ItemMove, MaterialMove, PlayerTurnRule } from '@gamepark/rules-api'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { isCharacter, Tile, TileDescriptions } from '../material/Tile'
import { PlayerColor } from '../PlayerColor'
import { BonusHelper } from './helpers/BonusHelper'
import { BEAGLE_SPACES, JourneyHelper } from './helpers/JourneyHelper'
import { MAX_CHARACTERS, NotebookHelper } from './helpers/NotebookHelper'
import { Memory } from './Memory'
import { RuleId } from './RuleId'

/**
 * Rulebook p. 6-9: optionally use a single Guide (Sail or Probe), then study one of the 3 animals facing the Beagle
 * or take inspiration from one of the characters facing it.
 */
export class StudyRule extends PlayerTurnRule<PlayerColor, MaterialType, LocationType> {
  getPlayerMoves() {
    const journey = new JourneyHelper(this.game)
    const notebook = new NotebookHelper(this.game, this.player)
    const canTakeCharacter = notebook.characters.length < MAX_CHARACTERS
    const moves: MaterialMove[] = journey.facingTiles
      .filter<Tile>((item) => !isCharacter(item.id) || canTakeCharacter)
      .moveItems<Tile>((item) => {
        if (isCharacter(item.id)) return { type: LocationType.CharacterSpace, player: this.player }
        const { ecosystem, animalClass } = TileDescriptions[item.id]
        const x = ecosystem! - 1
        const y = animalClass! - 1
        return { type: LocationType.AnimalSpace, player: this.player, x, y, z: notebook.countSpace(x, y) }
      })
    if (!this.remind(Memory.GuideUsed) && notebook.guides.length > 0) {
      const space = journey.beagleSpace
      moves.push(
        journey.beagle.moveItem({ type: LocationType.BeagleSpace, x: (space + 1) % BEAGLE_SPACES }),
        // Sailing back, the Beagle turns about (rotation): any move forward sets it straight again
        journey.beagle.moveItem({ type: LocationType.BeagleSpace, x: (space + BEAGLE_SPACES - 1) % BEAGLE_SPACES, rotation: true }),
        journey.facingTiles.moveItemsAtOnce({ type: LocationType.TileDeck, x: 0 })
      )
    }
    return moves
  }

  beforeItemMove(move: ItemMove) {
    if (isMoveItem(move) && move.itemType === MaterialType.Tile && move.location.player === this.player) {
      const item = this.material(MaterialType.Tile).getItem(move.itemIndex)
      this.memorize(Memory.BeagleMoves, new JourneyHelper(this.game).getDistance(item.location.x!, item.location.y!))
    }
    return []
  }

  afterItemMove(move: ItemMove) {
    if (isMoveItem(move) && move.itemType === MaterialType.Beagle) {
      return this.useGuide()
    }
    if (isMoveItemsAtOnce(move) && move.itemType === MaterialType.Tile) {
      return [...this.useGuide(), ...this.revealProbedTiles()]
    }
    if (isMoveItem(move) && move.itemType === MaterialType.Tile && move.location.player === this.player) {
      return this.resolveTile(move.itemIndex)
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

  resolveTile(index: number): MaterialMove[] {
    const item = this.material(MaterialType.Tile).getItem<Tile>(index)
    const bonus = new BonusHelper(this.game, this.player)
    const moves = bonus.getImmediateBonusMoves(item.id)
    let developTheory = !!TileDescriptions[item.id].theory
    if (item.location.type === LocationType.AnimalSpace) {
      moves.push(...bonus.getPublicationMoves(item.location.x!, item.location.y!))
      developTheory = item.location.z! > 0
    }
    moves.push(this.startRule(developTheory ? RuleId.DevelopTheory : RuleId.Voyage))
    return moves
  }
}
