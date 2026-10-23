import { MaterialGame, MaterialMove } from '@gamepark/rules-api'
import { LocationType } from '../../material/LocationType'
import { MaterialType } from '../../material/MaterialType'
import { Tile, TileDescriptions } from '../../material/Tile'
import { PlayerColor } from '../../PlayerColor'
import { MAX_COMPASSES, MAX_GUIDES, NotebookHelper } from './NotebookHelper'

/**
 * The immediate bonuses of a tile (rulebook p. 7 and 12). Above the limits (2 Guides, 5 Compasses),
 * the tile is still taken but the token is not.
 */
export class BonusHelper extends NotebookHelper {
  constructor(game: MaterialGame<PlayerColor, MaterialType, LocationType>, player: PlayerColor) {
    super(game, player)
  }

  getImmediateBonusMoves(tile: Tile): MaterialMove[] {
    const { guides, survey, emblematic } = TileDescriptions[tile]
    const moves: MaterialMove[] = []
    if (guides) moves.push(...this.hireGuides(guides))
    if (survey) moves.push(...this.survey())
    if (emblematic && !this.hasDarwinToken) {
      moves.push(this.material(MaterialType.DarwinToken).moveItem({ type: LocationType.DarwinTokenSpace, player: this.player }))
    }
    return moves
  }

  hireGuides(quantity: number) {
    const hired = Math.min(quantity, MAX_GUIDES - this.guides.length)
    return this.material(MaterialType.Guide)
      .location(LocationType.GuideSupply)
      .limit(hired)
      .moveItems({ type: LocationType.GuideSpace, player: this.player })
  }

  survey() {
    const supply = this.material(MaterialType.Compass).location(LocationType.CompassSupply)
    if (this.compassCount >= MAX_COMPASSES || !supply.getQuantity()) return []
    return [supply.moveItem({ type: LocationType.SurveySpace, player: this.player }, 1)]
  }

  /** A Publication for each row and each column the tile completes for the first time (p. 10) */
  getPublicationMoves(x: number, y: number): MaterialMove[] {
    if (this.countSpace(x, y) !== 1) return []
    const completed = (this.isRowComplete(y) ? 1 : 0) + (this.isColumnComplete(x) ? 1 : 0)
    return this.material(MaterialType.Publication)
      .location(LocationType.PublicationSupply)
      .limit(completed)
      .moveItems({ type: LocationType.PublicationSpace, player: this.player })
  }
}
