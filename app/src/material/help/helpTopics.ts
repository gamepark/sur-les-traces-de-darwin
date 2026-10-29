import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { HelpDisplayType, HelpHistory, MaterialMoveBuilder } from '@gamepark/rules-api'
import displayHelp = MaterialMoveBuilder.displayHelp

/**
 * The helps that explain a notion of the game rather than a piece (opened by displayRulesHelp, see rulesHelp in main.tsx).
 * They start far from the RuleId values: the header shows a help button for the rule whose id has one.
 */
export enum HelpTopic {
  Ecosystems = 100,
  AnimalClasses,
  TileIcons
}

/** A help opened from another one: the one displayed is kept, its back arrow returns to it */
export const topicHelp = (topic: HelpTopic) => displayHelp({ type: HelpDisplayType.Rules, ruleId: topic }, HelpHistory.Keep)

export const materialHelp = (itemType: MaterialType, id?: number) =>
  displayHelp({ type: HelpDisplayType.Material, itemType, item: id !== undefined ? { id } : {} }, HelpHistory.Keep)

/** The rule reminders printed at the foot of the notebook (location.id of a NotebookReminder location) */
export enum NotebookReminder {
  Guides = 1,
  Chart,
  Publication
}

export const reminderHelp = (player: PlayerColor, reminder: NotebookReminder) =>
  displayHelp({ type: HelpDisplayType.Location, location: { type: LocationType.NotebookReminder, player, id: reminder } }, HelpHistory.Keep)
