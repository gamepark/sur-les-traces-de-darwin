import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { HelpDisplayType, HelpHistory, MaterialMoveBuilder } from '@gamepark/rules-api'
import displayHelp = MaterialMoveBuilder.displayHelp

/** The helps that explain a notion of the game rather than a piece (opened by displayRulesHelp, see rulesHelp in main.tsx) */
export enum HelpTopic {
  Ecosystems = 1,
  AnimalClasses,
  TileIcons
}

/** A help opened from another one: the one displayed is kept, its back arrow returns to it */
export const topicHelp = (topic: HelpTopic) => displayHelp({ type: HelpDisplayType.Rules, ruleId: topic }, HelpHistory.Keep)

export const materialHelp = (itemType: MaterialType, id?: number) =>
  displayHelp({ type: HelpDisplayType.Material, itemType, item: id !== undefined ? { id } : {} }, HelpHistory.Keep)
