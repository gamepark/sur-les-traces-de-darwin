import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Theory } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import { isCharacter, Tile } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { HelpDisplay, HelpDisplayType } from '@gamepark/rules-api'
import { TFunction } from 'i18next'
import { HelpTopic } from './helpTopics'
import { theoryTitle } from './labels'
import { animalFacts, characterFacts } from './tileFacts'

/** The title of a help, as its sheet shows it: the back ribbon names the help it returns to */
export const helpName = (t: TFunction, help: HelpDisplay): string | undefined => {
  if (help.type === HelpDisplayType.Rules) {
    switch (help.ruleId as HelpTopic) {
      case HelpTopic.Ecosystems:
        return t('help.ecosystems.title', 'Ecosystems')
      case HelpTopic.AnimalClasses:
        return t('help.classes.title', 'Classes')
      case HelpTopic.TileIcons:
        return t('help.icons.title', 'The icons of the tiles')
    }
    return
  }
  if (help.type !== HelpDisplayType.Material) return
  const id = help.item.id
  switch (help.itemType as MaterialType) {
    case MaterialType.Tile:
      if (id === undefined) return t('help.tile-deck', 'The tile draw pile')
      return isCharacter(id as Tile) ? characterFacts[id as Tile]?.name : t(`tile.${id}.name`, animalFacts[id as Tile]?.name ?? '')
    case MaterialType.Theory:
      return id !== undefined ? theoryTitle(t, id as Theory) : t('help.theory-deck', 'The Theory draw pile')
    case MaterialType.Guide:
      return t('help.guide.title', 'Guide')
    case MaterialType.Compass:
      return t('help.compass.title', 'Compass')
    case MaterialType.Publication:
      return t('help.publication.title', 'Publication')
    case MaterialType.DarwinToken:
      return t('help.darwin.title', 'Darwin token')
    case MaterialType.Beagle:
      return t('help.beagle.title', 'The Beagle')
  }
  return
}
