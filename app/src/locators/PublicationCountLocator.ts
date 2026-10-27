import { LocationContext, LocationDescription, Locator, MaterialContext } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { NotebookHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { PublicationCount } from '../material/PublicationCount'
import { BOARD_HEIGHT, BOARD_WIDTH, getNotebookPlacement, rotateAround } from './TableLayout'

/** Beside the printed book of a notebook, at the right of the pile, from the centre of the notebook (measured on its image) */
const BESIDE_BOOK = { x: 5.75 - BOARD_WIDTH / 2, y: 1.95 - BOARD_HEIGHT / 2 }

class PublicationCountDescription extends LocationDescription {
  width = 1.45
  height = 0.95
  content = PublicationCount
}

/**
 * How many Publications a naturalist wrote, from 2 on (one is seen at once): a light slip of paper beside the books, like
 * the counter of the tile draw pile. It follows the notebook, askew and scaled like it.
 */
export class PublicationCountLocator extends Locator {
  locationDescription = new PublicationCountDescription()

  getLocations(context: MaterialContext) {
    return context.rules.players
      .filter((player) => new NotebookHelper(context.rules.game, player as PlayerColor).publications.length > 1)
      .map((player) => ({ type: LocationType.PublicationCount, player }))
  }

  getCoordinates(location: Location, context: MaterialContext) {
    const { x, y, scale, rotation } = getNotebookPlacement(location.player as PlayerColor, context)
    return { ...rotateAround({ x, y }, { x: BESIDE_BOOK.x * scale, y: BESIDE_BOOK.y * scale }, rotation), z: 1 }
  }

  getRotateZ(location: Location, context: MaterialContext) {
    return getNotebookPlacement(location.player as PlayerColor, context).rotation - 5
  }

  placeLocation(location: Location, context: LocationContext) {
    const transform = super.placeLocation(location, context)
    const { scale } = getNotebookPlacement(location.player as PlayerColor, context)
    if (scale !== 1) transform.push(`scale(${scale})`)
    return transform
  }
}
