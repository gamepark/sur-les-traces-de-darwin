import { ItemContext, TokenDescription } from '@gamepark/react-game'
import { isMoveItemType, isMoveItemsAtOnce, MaterialMove } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import back from '../images/tiles/tile-back.webp'
import { tileImages } from './TileImages'

/** 45 mm tiles at 100 px per cm, with a 2 mm baked shadow on each side */
export class TileDescription extends TokenDescription {
  width = 4.91
  height = 4.91
  images = tileImages
  backImage = back
  transparency = true

  /** Probe moves the 3 facing tiles at once: it is played with its button on the Beagle, never by dragging a tile */
  canDrag(move: MaterialMove, context: ItemContext) {
    return !isMoveItemsAtOnce(move) && super.canDrag(move, context)
  }

  /** A click on a tile facing the Beagle studies it: it has a single destination, its space of the notebook */
  canShortClick(move: MaterialMove, context: ItemContext) {
    return isMoveItemType(MaterialType.Tile)(move) && move.itemIndex === context.index && move.location.type !== LocationType.TileDeck
  }
}

export const tileDescription = new TileDescription()
