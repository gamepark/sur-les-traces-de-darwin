import { LocationDescription, Locator, MaterialContext } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { NotebookReminder } from '../material/help/helpTopics'
import { NotebookReminderHelp } from '../material/help/NotebookReminderHelp'
import { BOARD_HEIGHT, BOARD_WIDTH, getMainPlayer, getNotebookPlacement, rotateAround } from './TableLayout'

/** The two scrolls, measured on the notebook image (3331 × 2332 px, 100 px per cm): 2075 to 2320 px high */
const reminders: Record<NotebookReminder, { x: number; width: number }> = {
  [NotebookReminder.Guides]: { x: 615, width: 815 },
  [NotebookReminder.Chart]: { x: 1840, width: 1460 }
}
const TOP = 2075
const HEIGHT = 245

class NotebookReminderDescription extends LocationDescription {
  help = NotebookReminderHelp
  borderRadius = 0.3

  getLocationSize(location: Location) {
    return { width: reminders[location.id as NotebookReminder].width / 100, height: HEIGHT / 100 }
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
    return [NotebookReminder.Guides, NotebookReminder.Chart].map((id) => ({ type: LocationType.NotebookReminder, player, id }))
  }

  getCoordinates(location: Location, context: MaterialContext) {
    const { x, y, scale, rotation } = getNotebookPlacement(location.player as PlayerColor, context)
    const { x: left, width } = reminders[location.id as NotebookReminder]
    const offset = { x: ((left + width / 2) / 100 - BOARD_WIDTH / 2) * scale, y: ((TOP + HEIGHT / 2) / 100 - BOARD_HEIGHT / 2) * scale }
    return { ...rotateAround({ x, y }, offset, rotation), z: 1 }
  }

  getRotateZ(location: Location, context: MaterialContext) {
    return getNotebookPlacement(location.player as PlayerColor, context).rotation
  }
}
