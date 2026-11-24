import { LocationDescription, Locator } from '@gamepark/react-game'
import { Location, XYCoordinates } from '@gamepark/rules-api'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { TileIcon } from './TileIcon'


/**
 * Centre and diameter of each icon, measured on the pixels of the tile image (447 px): the crown spans 25 to 80 × 367 to
 * 415 px, the disc of the compass 344 to 419 × 345 to 415 px. In % of the tile, and em.
 */
const icons: Record<TileIcon, XYCoordinates & { size: number }> = {
  [TileIcon.Crown]: { x: 11.7, y: 87.5, size: 0.8 },
  [TileIcon.Survey]: { x: 85.3, y: 85, size: 0.95 }
}

class TileIconDescription extends LocationDescription {
  getLocationSize(location: Location) {
    const { size } = icons[location.id as TileIcon]
    return { width: size, height: size }
  }

  borderRadius = 0.5
}

/**
 * A place for the tutorial only (no location is laid there): the icon of a tile shown with a focus, the rest of the
 * tile darkened by the framework around it. location.parent: the index of the tile; location.id: the icon.
 */
export class TileIconLocator extends Locator {
  parentItemType = MaterialType.Tile
  locationDescription = new TileIconDescription()

  getPositionOnParent(location: Location) {
    const { x, y } = icons[location.id as TileIcon]
    return { x, y }
  }
}
