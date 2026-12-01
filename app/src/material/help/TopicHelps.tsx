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
      title={t('help.ecosystems.title')}
      subtitle={t('help.ecosystems.subtitle')}
      badges={getEnumValues(Ecosystem).map((ecosystem) => (
        <Badge key={ecosystem} icon={<EcosystemIcon ecosystem={ecosystem} />}>
          {ecosystemName(t, ecosystem)}
        </Badge>
      ))}
    >
      <SheetSection title={t('help.ecosystems.where')}>
        <SheetLine>{t('help.ecosystems.tile')}</SheetLine>
        <SheetLine>{t('help.ecosystems.notebook')}</SheetLine>
      </SheetSection>
      <SheetSection title={t('help.ecosystems.score')}>
        <SheetLine icon={<SheetIcon src={publication} />}>
          <Trans i18nKey="help.ecosystems.publication" components={{ piece: publicationLink }} />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={theoryBackImage()} />}>
          <Trans i18nKey="help.ecosystems.theories" components={{ chapters: <Chapters scoring={TheoryScoring.Ecosystem} /> }} />
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

export const AnimalClassesHelp: FC = () => {
  const { t } = useTranslation()
  return (
    <SpecimenSheet
      title={t('help.classes.title')}
      subtitle={t('help.classes.subtitle')}
      badges={getEnumValues(AnimalClass).map((animalClass) => (
        <Badge key={animalClass} icon={<ClassIcon animalClass={animalClass} />}>
          {className(t, animalClass)}
        </Badge>
      ))}
    >
      <SheetSection title={t('help.ecosystems.where')}>
        <SheetLine>{t('help.classes.tile')}</SheetLine>
        <SheetLine>{t('help.classes.notebook')}</SheetLine>
      </SheetSection>
      <SheetSection title={t('help.ecosystems.score')}>
        <SheetLine icon={<SheetIcon src={publication} />}>
          <Trans i18nKey="help.classes.publication" components={{ piece: publicationLink }} />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={theoryBackImage()} />}>
          <Trans i18nKey="help.classes.theories" components={{ chapters: <Chapters scoring={TheoryScoring.AnimalClass} /> }} />
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

export const TileIconsHelp: FC = () => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const { t } = useTranslation()
  return (
    <SpecimenSheet title={t('help.icons.title')} subtitle={t('help.icons.subtitle')}>
      <SheetSection title={t('help.when-studied')}>
        <CompassRule />
        <GuideRule />
        <SheetLine icon={<SheetIcon src={emblematic} />}>
          {isCorrespondences(rules) ? (
            <Trans
              i18nKey="help.icons.emblematic.england"
              components={pieceIcons()}
            />
          ) : (
            <Trans
              i18nKey="help.icons.emblematic"
              components={pieceIcons()}
            />
          )}
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.at-the-end')}>
        <SheetLine icon={<SheetIcon src={discovery} />}>{t('help.icons.discovery')}</SheetLine>
        <ChartRule />
        <SheetLine icon={<SheetIcon src={emblematic} />}>
          <Trans i18nKey="help.icons.emblematic.end" components={{ chapter: <ChapterLink theory={Theory.Conclusion} /> }} />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={guideIcon} oval />}>
          <Trans i18nKey="help.icons.guide.end" components={{ chapter: <ChapterLink theory={Theory.MorphologyAndEmbryology} /> }} />
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.icons.covered.title')}>
        <SheetLine>
          <Trans
            i18nKey="help.icons.covered"
            components={{ ...pieceIcons(), cls: <TopicLink topic={HelpTopic.AnimalClasses} />, eco: <TopicLink topic={HelpTopic.Ecosystems} /> }}
          />
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}
