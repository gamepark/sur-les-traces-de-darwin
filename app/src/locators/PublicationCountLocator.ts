import { LocationContext, LocationDescription, Locator, MaterialContext } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { NotebookHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { PublicationCount } from '../material/PublicationCount'
import { countShadowCss } from '../material/countStyles'
import { BOARD_HEIGHT, BOARD_WIDTH, getNotebookPlacement, JOURNEY_ROTATION, onJourneyBoard, publicationSupplyOnBoard, rotateAround } from './TableLayout'

/** Across the bottom right corner of the printed book of a notebook, from the centre of the notebook (measured on its image) */
const ON_BOOK = { x: 4.75 - BOARD_WIDTH / 2, y: 2.6 - BOARD_HEIGHT / 2 }

class PublicationCountDescription extends LocationDescription {
  extraCss = countShadowCss
  width = 1.6
  height = 1.05
  content = PublicationCount
}

/**
 * How many Publications there are in a pile, on a light slip of paper across its corner, like the counter of the tile
 * draw pile: in a notebook from 2 on (one is seen at once), following the notebook, askew and scaled like it; on the supply
 * of the Journey board (no player) as long as there is one left.
 */
export class PublicationCountLocator extends Locator {
  locationDescription = new PublicationCountDescription()

  getLocations(context: MaterialContext) {
    const notebooks = context.rules.players
      .filter((player) => new NotebookHelper(context.rules.game, player as PlayerColor).publications.length > 1)
      .map((player) => ({ type: LocationType.PublicationCount, player }))
    const supply = context.rules.material(MaterialType.Publication).location(LocationType.PublicationSupply).length
    return supply ? [...notebooks, { type: LocationType.PublicationCount }] : notebooks
  }

  getCoordinates(location: Location, context: MaterialContext) {
    if (location.player === undefined) return { ...onJourneyBoard({ x: publicationSupplyOnBoard.x + 1.5, y: publicationSupplyOnBoard.y + 1.1 }, context), z: 2 }
    const { x, y, scale, rotation } = getNotebookPlacement(location.player as PlayerColor, context)
    return { ...rotateAround({ x, y }, { x: ON_BOOK.x * scale, y: ON_BOOK.y * scale }, rotation), z: 1 }
  }

  getRotateZ(location: Location, context: MaterialContext) {
    if (location.player === undefined) return JOURNEY_ROTATION - 5
    return getNotebookPlacement(location.player as PlayerColor, context).rotation - 5
  }

  placeLocation(location: Location, context: LocationContext) {
    const transform = super.placeLocation(location, context)
    if (location.player === undefined) return transform
    const { scale } = getNotebookPlacement(location.player as PlayerColor, context)
    if (scale !== 1) transform.push(`scale(${scale})`)
    return transform
  }
}
