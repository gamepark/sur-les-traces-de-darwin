import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { getEnumValues } from '@gamepark/rules-api'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Theory, TheoryDescriptions, TheoryScoring } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import { AnimalClass, Ecosystem } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { FC, Fragment } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import chart from '../../images/icons/chart.webp'
import discovery from '../../images/icons/discovery.webp'
import emblematic from '../../images/icons/emblematic.webp'
import theoryBack from '../../images/theories/theory-back.webp'
import compass from '../../images/tokens/compass.webp'
import guide from '../../images/tokens/guide-1.jpg'
import publication from '../../images/tokens/publication-1.webp'
import { ChapterLink, PieceLink } from './HelpLink'
import { className, classIcons, ecosystemIcons, ecosystemName } from './labels'
import { Badge, SheetIcon, SheetLine, SheetSection, SpecimenSheet } from './SpecimenSheet'

/** The chapters that count a family of animals, each one a link to its help */
const Chapters: FC<{ scoring: TheoryScoring }> = ({ scoring }) => (
  <>
    {getEnumValues(Theory)
      .filter((theory) => TheoryDescriptions[theory].scoring === scoring)
      .map((theory, index) => (
        <Fragment key={theory}>
          {index > 0 && ', '}
          <ChapterLink theory={theory} />
        </Fragment>
      ))}
  </>
)

const publicationLink = <PieceLink type={MaterialType.Publication} id={1} />

export const EcosystemsHelp: FC = () => {
  const { t } = useTranslation()
  return (
    <SpecimenSheet
      title={t('help.ecosystems.title', 'Ecosystems')}
      subtitle={t('help.ecosystems.subtitle', 'The 4 columns of your notebook')}
      badges={getEnumValues(Ecosystem).map((ecosystem) => (
        <Badge key={ecosystem} icon={<FontAwesomeIcon icon={ecosystemIcons[ecosystem]} />}>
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
        <SheetLine icon={<SheetIcon src={theoryBack} />}>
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
        <Badge key={animalClass} icon={<FontAwesomeIcon icon={classIcons[animalClass]} />}>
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
        <SheetLine icon={<SheetIcon src={theoryBack} />}>
          <Trans i18nKey="help.classes.theories" defaults="The Theories that count the animals of a class: <chapters/>." components={{ chapters: <Chapters scoring={TheoryScoring.AnimalClass} /> }} />
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

export const TileIconsHelp: FC = () => {
  const { t } = useTranslation()
  return (
    <SpecimenSheet title={t('help.icons.title', 'The icons of the tiles')} subtitle={t('help.icons.subtitle', 'What an animal or a character brings')}>
      <SheetSection title={t('help.when-studied', 'When you study it')}>
        <SheetLine icon={<SheetIcon src={compass} />}>
          <Trans i18nKey="help.icons.compass" defaults="Compass: take a <piece>Compass</piece> (5 at most)." components={{ piece: <PieceLink type={MaterialType.Compass} /> }} />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={guide} round />}>
          <Trans i18nKey="help.icons.guide" defaults="Guide: hire a <piece>Guide</piece> (2 at most), to Sail or Probe later." components={{ piece: <PieceLink type={MaterialType.Guide} id={1} /> }} />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={emblematic} />}>
          <Trans
            i18nKey="help.icons.emblematic"
            defaults="Crown: an emblematic animal. Take the <piece>Darwin token</piece>, from whoever holds it."
            components={{ piece: <PieceLink type={MaterialType.DarwinToken} /> }}
          />
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.at-the-end', 'At the end of the game')}>
        <SheetLine icon={<SheetIcon src={discovery} />}>{t('help.icons.discovery', 'Laurels: Discovery, the VP of the animal, while it is visible.')}</SheetLine>
        <SheetLine icon={<SheetIcon src={chart} />}>{t('help.icons.chart', 'Chart: 1 VP per Compass you have, while it is visible.')}</SheetLine>
        <SheetLine icon={<SheetIcon src={emblematic} />}>
          <Trans i18nKey="help.icons.emblematic.end" defaults="Crown: counts for <chapter/> while it is visible." components={{ chapter: <ChapterLink theory={Theory.Conclusion} /> }} />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={guide} round />}>
          <Trans i18nKey="help.icons.guide.end" defaults="Guide: counts for <chapter/> while it is visible." components={{ chapter: <ChapterLink theory={Theory.MorphologyAndEmbryology} /> }} />
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.icons.covered.title', 'A covered animal')}>
        <SheetLine>{t('help.icons.covered', 'Once covered by another animal, its icons and its VP no longer count; it still counts for the Theories of class, ecosystem and quarter.')}</SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}
