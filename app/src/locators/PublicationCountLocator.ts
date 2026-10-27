import { LocationContext, LocationDescription, Locator, MaterialContext } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { NotebookHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { PublicationCount } from '../material/PublicationCount'
import { BOARD_HEIGHT, BOARD_WIDTH, getNotebookPlacement, rotateAround } from './TableLayout'

/** Across the bottom right corner of the printed book of a notebook, from the centre of the notebook (measured on its image) */
const ON_BOOK = { x: 4.75 - BOARD_WIDTH / 2, y: 2.6 - BOARD_HEIGHT / 2 }

class PublicationCountDescription extends LocationDescription {
  width = 1.6
  height = 1.05
  content = PublicationCount
}

/**
 * How many Publications a naturalist wrote, from 2 on (one is seen at once): the books lie in a single pile, a light slip
 * of paper across its corner tells how many, like the counter of the tile draw pile. It follows the notebook, askew and scaled like it.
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
    return { ...rotateAround({ x, y }, { x: ON_BOOK.x * scale, y: ON_BOOK.y * scale }, rotation), z: 1 }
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
