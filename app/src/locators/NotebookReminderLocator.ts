import { LocationDescription, Locator, MaterialContext } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { NotebookReminder } from '../material/help/helpTopics'
import { NotebookReminderHelp } from '../material/help/NotebookReminderHelp'
import { BOARD_HEIGHT, BOARD_WIDTH, getMainPlayer, getNotebookPlacement, rotateAround } from './TableLayout'

/** The reminders, measured on the notebook image (3331 × 2332 px, 100 px per cm): the two scrolls at its foot, the coloured panel of the book */
const reminders: Record<NotebookReminder, { x: number; y: number; width: number; height: number }> = {
  [NotebookReminder.Guides]: { x: 615, y: 2075, width: 815, height: 245 },
  [NotebookReminder.Chart]: { x: 1840, y: 2075, width: 1460, height: 245 },
  [NotebookReminder.Publication]: { x: 77, y: 0, width: 540, height: 378 }
}

class NotebookReminderDescription extends LocationDescription {
  help = NotebookReminderHelp
  borderRadius = 0.3

  getLocationSize(location: Location) {
    const { width, height } = reminders[location.id as NotebookReminder]
    return { width: width / 100, height: height / 100 }
  }
}

/**
 * A click on a reminder of the notebook shown large opens its help. The small notebooks have none: a click on them
 * shows them large. The area is placed on the table from the notebook's placement (as a child of the notebook item,
 * the framework could nest it in another notebook).
 */
export class NotebookReminderLocator extends Locator {
  locationDescription = new NotebookReminderDescription()

  getLocations(context: MaterialContext) {
    const player = getMainPlayer(context)
    return [NotebookReminder.Guides, NotebookReminder.Chart, NotebookReminder.Publication].map((id) => ({ type: LocationType.NotebookReminder, player, id }))
  }

  getCoordinates(location: Location, context: MaterialContext) {
    const { x, y, scale, rotation } = getNotebookPlacement(location.player as PlayerColor, context)
    const area = reminders[location.id as NotebookReminder]
    const offset = { x: ((area.x + area.width / 2) / 100 - BOARD_WIDTH / 2) * scale, y: ((area.y + area.height / 2) / 100 - BOARD_HEIGHT / 2) * scale }
    // Just above the notebook, under the pieces laid on it: a Guide, a Compass or a Publication keeps its own help
    return { ...rotateAround({ x, y }, offset, rotation), z: 0.02 }
  }

  getRotateZ(location: Location, context: MaterialContext) {
    return getNotebookPlacement(location.player as PlayerColor, context).rotation
  }
}
