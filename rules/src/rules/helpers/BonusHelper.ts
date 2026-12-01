import { MaterialGame, MaterialMove } from '@gamepark/rules-api'
import { AdvancedPublication, AdvancedPublicationDescriptions, columnSlot, rowSlot } from '../../material/AdvancedPublication'
import { Classification, classificationSpace, isCharacterClassification } from '../../material/Classification'
import { LocationType } from '../../material/LocationType'
import { MaterialType } from '../../material/MaterialType'
import { isCharacter, Tile, TileDescriptions } from '../../material/Tile'
import { PlayerColor } from '../../PlayerColor'
import { Bonus } from '../Bonus'
import { Memory } from '../Memory'
import { MAX_COMPASSES, MAX_GUIDES, NotebookHelper } from './NotebookHelper'

/**
 * The immediate bonuses of a tile (rulebook p. 7 and 12, Correspondances rules p. 4-8). Above the limits (2 Guides,
 * 5 Compasses), the tile is still taken but the token is not.
 */
export class BonusHelper extends NotebookHelper {
  constructor(game: MaterialGame<PlayerColor, MaterialType, LocationType>, player: PlayerColor) {
    super(game, player)
  }

  get expansion() {
    return !!this.remind(Memory.Correspondences)
  }

  /**
   * A tile was just placed in the notebook: the moves at once (Classification token validated, Publications written),
   * and the bonuses to resolve in order (those of the tile, of the advanced Publications, a Theory for an animal
   * covered)
   */
  resolveTile(index: number): { moves: MaterialMove[]; bonuses: Bonus[] } {
    const item = this.material(MaterialType.Tile).getItem<Tile>(index)
    const moves = this.validateClassifications(item.location.x, item.location.y, isCharacter(item.id))
    const bonuses = this.tileBonuses(item.id)
    if (item.location.type === LocationType.AnimalSpace) {
      const publications = this.getPublications(item.location.x!, item.location.y!)
      moves.push(...publications.moves)
      bonuses.push(...publications.bonuses)
      if (item.location.z! > 0) bonuses.push(Bonus.Theory)
    }
    return { moves, bonuses }
  }

  tileBonuses(tile: Tile): Bonus[] {
    const { guides, survey, emblematic, theory, correspondence, classification, publication, theorySwap } = TileDescriptions[tile]
    const bonuses: Bonus[] = Array<Bonus>(guides ?? 0).fill(Bonus.Guide)
    if (survey) bonuses.push(Bonus.Survey)
    if (emblematic) bonuses.push(this.expansion ? Bonus.MoveDarwin : Bonus.DarwinToken)
    bonuses.push(...Array<Bonus>(correspondence ?? 0).fill(Bonus.Correspondence))
    bonuses.push(...Array<Bonus>(classification ?? 0).fill(Bonus.Classification))
    if (publication) bonuses.push(Bonus.Publication)
    if (theory) bonuses.push(Bonus.Theory)
    if (theorySwap) bonuses.push(Bonus.SwapTheory)
    return bonuses
  }

  hireGuides(quantity: number) {
    const hired = Math.min(quantity, MAX_GUIDES - this.guides.length)
    return this.material(MaterialType.Guide)
      .location(LocationType.GuideSupply)
      .limit(hired)
      .moveItems({ type: LocationType.GuideSpace, player: this.player })
  }

  survey(): MaterialMove[] {
    if (this.compassCount >= MAX_COMPASSES) return []
    return [this.takeToken(MaterialType.Compass, LocationType.SurveySpace)]
  }

  /**
   * No rulebook limits the Compasses and the Envelopes to the tokens of the box: their supplies are unlimited, not in the
   * state of the game. A token taken is created in the notebook (it merges with the ones already there), a token spent
   * is deleted.
   */
  private takeToken(type: MaterialType, space: LocationType): MaterialMove {
    return this.material(type).createItem({ location: { type: space, player: this.player }, quantity: 1 })
  }

  takeDarwinToken(): MaterialMove[] {
    if (this.hasDarwinToken) return []
    return [this.material(MaterialType.DarwinToken).moveItem({ type: LocationType.DarwinTokenSpace, player: this.player })]
  }

  writePublication() {
    return this.publicationSupply.deal({ type: LocationType.PublicationSpace, player: this.player }, 1)
  }

  /** The pile of Publications, shuffled at setup: the one on top is written first */
  get publicationSupply() {
    return this.material(MaterialType.Publication).location(LocationType.PublicationSupply).deck()
  }

  takeEnvelope(): MaterialMove[] {
    return [this.takeToken(MaterialType.Envelope, LocationType.EnvelopeSpace)]
  }

  /**
   * A Publication for each row and each column the tile completes for the first time (p. 10). With the expansion, the
   * first to complete it takes the advanced Publication of that animal class or ecosystem, and its bonus (rules p. 7).
   */
  getPublications(x: number, y: number): { moves: MaterialMove[]; bonuses: Bonus[] } {
    const moves: MaterialMove[] = []
    const bonuses: Bonus[] = []
    if (this.countSpace(x, y) !== 1) return { moves, bonuses }
    const slots: number[] = []
    if (this.isRowComplete(y)) slots.push(rowSlot(y))
    if (this.isColumnComplete(x)) slots.push(columnSlot(x))
    let regular = 0
    for (const slot of slots) {
      const advanced = this.material(MaterialType.Publication).location(
        (location) => location.type === LocationType.AdvancedPublicationSlot && location.x === slot
      )
      if (advanced.length) {
        moves.push(advanced.moveItem({ type: LocationType.PublicationSpace, player: this.player }))
        bonuses.push(...AdvancedPublicationDescriptions[advanced.getItem<AdvancedPublication>()!.id].bonuses)
      } else {
        regular++
      }
    }
    moves.push(...this.publicationSupply.deal({ type: LocationType.PublicationSpace, player: this.player }, regular))
    return { moves, bonuses }
  }

  /** Where a Classification token goes, and whether it is validated at once: a tile already lies on its space */
  placeClassification(classification: Classification) {
    if (isCharacterClassification(classification)) {
      return { type: LocationType.ClassificationSpace, player: this.player, rotation: this.characters.length > 0 }
    }
    const { x, y } = classificationSpace(classification)
    return { type: LocationType.ClassificationSpace, player: this.player, x, y, rotation: this.countSpace(x, y) > 0 }
  }

  /** A tile placed on the space of a Classification token turns it on its 2 VP side */
  validateClassifications(x: number | undefined, y: number | undefined, character: boolean): MaterialMove[] {
    return this.classifications
      .filter((item) => !item.location.rotation && (character ? item.location.x === undefined : item.location.x === x && item.location.y === y))
      .moveItems((item) => ({ ...item.location, rotation: true }))
  }
}
