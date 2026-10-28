import { AnimalClass, Ecosystem } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { TopicLink } from './HelpLink'
import { HelpTopic } from './helpTopics'
import { className, ecosystemName } from './labels'
import { ClassIcon, EcosystemIcon } from './LabelIcons'
import { Badge } from './SpecimenSheet'

/** An animal class as a pill: its silhouette and its name, opening the help of the classes */
export const ClassPill: FC<{ animalClass: AnimalClass; inline?: boolean }> = ({ animalClass, inline }) => {
  const { t } = useTranslation()
  return (
    <TopicLink topic={HelpTopic.AnimalClasses} bare>
      <Badge icon={<ClassIcon animalClass={animalClass} />} inline={inline}>{className(t, animalClass)}</Badge>
    </TopicLink>
  )
}

/** An ecosystem as a pill: its continent and its name, opening the help of the ecosystems */
export const EcosystemPill: FC<{ ecosystem: Ecosystem; inline?: boolean }> = ({ ecosystem, inline }) => {
  const { t } = useTranslation()
  return (
    <TopicLink topic={HelpTopic.Ecosystems} bare>
      <Badge icon={<EcosystemIcon ecosystem={ecosystem} />} inline={inline}>{ecosystemName(t, ecosystem)}</Badge>
    </TopicLink>
  )
}
