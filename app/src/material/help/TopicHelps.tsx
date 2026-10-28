import { getEnumValues } from '@gamepark/rules-api'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Theory, TheoryDescriptions, TheoryScoring } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import { AnimalClass, Ecosystem } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { useRules } from '@gamepark/react-game'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { isCorrespondences } from '../../expansion'
import { Trans, useTranslation } from 'react-i18next'
import discovery from '../../images/icons/discovery.webp'
import emblematic from '../../images/icons/emblematic.webp'
import guideIcon from '../../images/icons/guide-icon.jpg'
import { theoryBackImage } from '../backImages'
import publication from '../../images/tokens/publication-1.webp'
import { ChapterLink, ChapterList, PieceLink, TopicLink } from './HelpLink'
import { HelpTopic } from './helpTopics'
import { className, ecosystemName } from './labels'
import { ClassIcon, EcosystemIcon } from './LabelIcons'
import { ChartRule, CompassRule, GuideRule } from './RuleLines'
import { pieceIcons } from './PieceIcons'
import { Badge, SheetIcon, SheetLine, SheetSection, SpecimenSheet } from './SpecimenSheet'

/** The chapters that count a family of animals, each one a link to its help */
const Chapters: FC<{ scoring: TheoryScoring }> = ({ scoring }) => (
  <ChapterList theories={getEnumValues(Theory).filter((theory) => TheoryDescriptions[theory].scoring === scoring)} />
)

const publicationLink = <PieceLink type={MaterialType.Publication} id={1} />

export const EcosystemsHelp: FC = () => {
  const { t } = useTranslation()
  return (
    <SpecimenSheet
      title={t('help.ecosystems.title', 'Ecosystems')}
      subtitle={t('help.ecosystems.subtitle', 'The 4 columns of your notebook')}
      badges={getEnumValues(Ecosystem).map((ecosystem) => (
        <Badge key={ecosystem} icon={<EcosystemIcon ecosystem={ecosystem} />}>
          {ecosystemName(t, ecosystem)}
        </Badge>
      ))}
    >
      <SheetSection title={t('help.ecosystems.where', 'On the tiles and in the notebook')}>
        <SheetLine>{t('help.ecosystems.tile', 'The ecosystem of an animal is the continent printed in colour at the top right of its tile.')}</SheetLine>
        <SheetLine>{t('help.ecosystems.notebook', 'Each column of your notebook is an ecosystem: a studied animal goes on the space of its ecosystem and of its class.')}</SheetLine>
      </SheetSection>
      <SheetSection title={t('help.ecosystems.score', 'What they bring')}>
        <SheetLine icon={<SheetIcon src={publication} />}>
          <Trans i18nKey="help.ecosystems.publication" defaults="Fill the 4 spaces of a column: write a <piece>Publication</piece>." components={{ piece: publicationLink }} />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={theoryBackImage()} />}>
          <Trans i18nKey="help.ecosystems.theories" defaults="The Theories that count the animals of an ecosystem: <chapters/>." components={{ chapters: <Chapters scoring={TheoryScoring.Ecosystem} /> }} />
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

export const AnimalClassesHelp: FC = () => {
  const { t } = useTranslation()
  return (
    <SpecimenSheet
      title={t('help.classes.title', 'Classes')}
      subtitle={t('help.classes.subtitle', 'The 4 rows of your notebook')}
      badges={getEnumValues(AnimalClass).map((animalClass) => (
        <Badge key={animalClass} icon={<ClassIcon animalClass={animalClass} />}>
          {className(t, animalClass)}
        </Badge>
      ))}
    >
      <SheetSection title={t('help.ecosystems.where', 'On the tiles and in the notebook')}>
        <SheetLine>{t('help.classes.tile', 'The class of an animal is the silhouette in the disc at the top left of its tile.')}</SheetLine>
        <SheetLine>{t('help.classes.notebook', 'Each row of your notebook is a class: a studied animal goes on the space of its class and of its ecosystem.')}</SheetLine>
      </SheetSection>
      <SheetSection title={t('help.ecosystems.score', 'What they bring')}>
        <SheetLine icon={<SheetIcon src={publication} />}>
          <Trans i18nKey="help.classes.publication" defaults="Fill the 4 spaces of a row: write a <piece>Publication</piece>." components={{ piece: publicationLink }} />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={theoryBackImage()} />}>
          <Trans i18nKey="help.classes.theories" defaults="The Theories that count the animals of a class: <chapters/>." components={{ chapters: <Chapters scoring={TheoryScoring.AnimalClass} /> }} />
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

export const TileIconsHelp: FC = () => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const { t } = useTranslation()
  return (
    <SpecimenSheet title={t('help.icons.title', 'The icons of the tiles')} subtitle={t('help.icons.subtitle', 'What an animal or a character brings')}>
      <SheetSection title={t('help.when-studied', 'When you study it')}>
        <CompassRule />
        <GuideRule />
        <SheetLine icon={<SheetIcon src={emblematic} />}>
          {isCorrespondences(rules) ? (
            <Trans
              i18nKey="help.icons.emblematic.england"
              defaults="Crown (Move): move the <darwin/> to the next space of the <england>England board</england> and resolve the bonus of the space it lands on."
              components={pieceIcons()}
            />
          ) : (
            <Trans
              i18nKey="help.icons.emblematic"
              defaults="Crown: an emblematic animal. Take the <darwin/>, from whoever holds it."
              components={pieceIcons()}
            />
          )}
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.at-the-end', 'At the end of the game')}>
        <SheetLine icon={<SheetIcon src={discovery} />}>{t('help.icons.discovery', 'The number in the laurel wreath: the VP the tile is worth at the end of the game, as long as it is not covered.')}</SheetLine>
        <ChartRule />
        <SheetLine icon={<SheetIcon src={emblematic} />}>
          <Trans i18nKey="help.icons.emblematic.end" defaults="Crown: counts for <chapter/> while it is visible." components={{ chapter: <ChapterLink theory={Theory.Conclusion} /> }} />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={guideIcon} oval />}>
          <Trans i18nKey="help.icons.guide.end" defaults="Guide: counts for <chapter/> while it is visible." components={{ chapter: <ChapterLink theory={Theory.MorphologyAndEmbryology} /> }} />
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.icons.covered.title', 'A covered animal')}>
        <SheetLine>
          <Trans
            i18nKey="help.icons.covered"
            defaults="Once covered by another animal, its icons and its VP no longer count; it still counts for the <theory/> of its <cls>class</cls>, its <eco>ecosystem</eco> and its quarter."
            components={{ ...pieceIcons(), cls: <TopicLink topic={HelpTopic.AnimalClasses} />, eco: <TopicLink topic={HelpTopic.Ecosystems} /> }}
          />
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}
