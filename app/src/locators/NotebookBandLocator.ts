import { LocationDescription, Locator, MaterialContext } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { BAND_HEIGHT, BOARD_HEIGHT, BOARD_WIDTH, getNotebookPlacement, rotateAround } from './TableLayout'

class NotebookBandDescription extends LocationDescription {
  getLocationSize(location: Location, context: MaterialContext) {
    const { scale } = getNotebookPlacement(location.player as PlayerColor, context)
    return { width: BOARD_WIDTH * scale, height: BAND_HEIGHT }
  }
}

/**
 * A place for the tutorial only (nothing is laid there): the band above a notebook (see NotebookBands), shown with a
 * focus. It lies where the band is drawn: above the notebook, turned with it.
 */
export class NotebookBandLocator extends Locator {
  locationDescription = new NotebookBandDescription()

  getCoordinates(location: Location, context: MaterialContext) {
    const { x, y, scale, rotation } = getNotebookPlacement(location.player as PlayerColor, context)
    return rotateAround({ x, y }, { x: 0, y: -(BOARD_HEIGHT * scale) / 2 - BAND_HEIGHT / 2 }, rotation)
  }

  getRotateZ(location: Location, context: MaterialContext) {
    return getNotebookPlacement(location.player as PlayerColor, context).rotation
  }
}
