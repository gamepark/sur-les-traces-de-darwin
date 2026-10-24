import { ComponentType } from 'react'
import { HelpTopic } from './helpTopics'
import { AnimalClassesHelp, EcosystemsHelp, TileIconsHelp } from './TopicHelps'

/** The helps of the notions of the game, given to the GameProvider */
export const rulesHelp: Record<HelpTopic, ComponentType<{ close: () => void }>> = {
  [HelpTopic.Ecosystems]: EcosystemsHelp,
  [HelpTopic.AnimalClasses]: AnimalClassesHelp,
  [HelpTopic.TileIcons]: TileIconsHelp
}
