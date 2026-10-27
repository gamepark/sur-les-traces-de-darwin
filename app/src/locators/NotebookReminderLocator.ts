import { LocationDescription, Locator, MaterialContext } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { NotebookReminder } from '../material/help/helpTopics'
import { NotebookReminderHelp } from '../material/help/NotebookReminderHelp'
import { getMainPlayer } from './TableLayout'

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
 * shows them large.
 */
export class NotebookReminderLocator extends Locator {
  parentItemType = MaterialType.Notebook
  locationDescription = new NotebookReminderDescription()

  getParentItem(location: Location, context: MaterialContext) {
    return context.material[MaterialType.Notebook]?.getStaticItems(context).find((item) => item.location.player === location.player)
  }

  getLocations(context: MaterialContext) {
    const player = getMainPlayer(context)
    return [NotebookReminder.Guides, NotebookReminder.Chart].map((id) => ({ type: LocationType.NotebookReminder, player, id }))
  }

  getPositionOnParent(location: Location) {
    const { x, width } = reminders[location.id as NotebookReminder]
    return { x: ((x + width / 2) / 3331) * 100, y: ((TOP + HEIGHT / 2) / 2332) * 100 }
  }
}
