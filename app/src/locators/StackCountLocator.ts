import { LocationContext, LocationDescription, Locator, MaterialContext } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { NotebookHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { countShadowCss } from '../material/countStyles'
import { StackCount } from '../material/StackCount'
import { animalColumns, animalRows, STACK_SHIFT } from './NotebookLocators'
import { BOARD_HEIGHT, BOARD_WIDTH, getNotebookPlacement, rotateAround } from './TableLayout'

/** The slip across the top right corner of the top tile of a pile, from its centre */
const ON_CORNER = { x: 1.95, y: -2.05 }

class StackCountDescription extends LocationDescription {
  extraCss = countShadowCss
  width = 1.35
  height = 0.9
  content = StackCount
}

/**
 * How many animals were studied on a space of a notebook, from 2 on: only the top one is seen, and the others count for
 * the Theories, and tell how many of this ecosystem and class are left (4 in the box, 5 with Correspondances). On every
 * notebook, following it, askew and scaled like it.
 */
export class StackCountLocator extends Locator {
  locationDescription = new StackCountDescription()

  getLocations(context: MaterialContext) {
    return context.rules.players.flatMap((player) => {
      const notebook = new NotebookHelper(context.rules.game, player as PlayerColor)
      return [0, 1, 2, 3].flatMap((x) =>
        [0, 1, 2, 3].filter((y) => notebook.countSpace(x, y) > 1).map((y) => ({ type: LocationType.StackCount, player, x, y }))
      )
    })
  }

  getCoordinates(location: Location, context: MaterialContext) {
    const { x, y, scale, rotation } = getNotebookPlacement(location.player as PlayerColor, context)
    const shift = (new NotebookHelper(context.rules.game, location.player as PlayerColor).countSpace(location.x!, location.y!) - 1) * STACK_SHIFT
    const offset = {
      x: ((animalColumns[location.x!] / 100) * BOARD_WIDTH - BOARD_WIDTH / 2 + shift + ON_CORNER.x) * scale,
      y: ((animalRows[location.y!] / 100) * BOARD_HEIGHT - BOARD_HEIGHT / 2 + shift + ON_CORNER.y) * scale
    }
    return { ...rotateAround({ x, y }, offset, rotation), z: 1 }
  }

  getRotateZ(location: Location, context: MaterialContext) {
    return getNotebookPlacement(location.player as PlayerColor, context).rotation + 5
  }

  placeLocation(location: Location, context: LocationContext) {
    const transform = super.placeLocation(location, context)
    const { scale } = getNotebookPlacement(location.player as PlayerColor, context)
    if (scale !== 1) transform.push(`scale(${scale})`)
    return transform
  }
}
