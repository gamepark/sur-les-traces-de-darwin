import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Theory } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import { MaterialHelpProps, usePlayerId, usePlayerName, useRules } from '@gamepark/react-game'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { NotebookHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { DARWIN_TOKEN_VP, PUBLICATION_VP, ScoreHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/ScoreHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import chart from '../../images/icons/chart.webp'
import emblematic from '../../images/icons/emblematic.webp'
import beagle from '../../images/tokens/beagle.webp'
import compass from '../../images/tokens/compass.webp'
import darwin from '../../images/tokens/darwin.webp'
import guide from '../../images/tokens/guide-1.jpg'
import publication from '../../images/tokens/publication-1.webp'
import { GuideActions } from './HelpActions'
import { ChapterLink, PieceLink, TopicLink } from './HelpLink'
import { HelpTopic } from './helpTopics'
import { SheetIcon, SheetLine, SheetSection, SpecimenSheet } from './SpecimenSheet'

/** The helps of the tokens and of the Beagle: what they do, their limit, what they are worth for me now */
const useReader = (player?: number) => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const me = usePlayerId<PlayerColor>()
  const reader = (player as PlayerColor | undefined) ?? me
  return {
    rules,
    notebook: reader !== undefined ? new NotebookHelper(rules.game, reader) : undefined,
    score: reader !== undefined ? new ScoreHelper(rules.game, reader) : undefined
  }
}

export const GuideHelp: FC<MaterialHelpProps> = ({ item, closeDialog }) => {
  const { t } = useTranslation()
  const { notebook } = useReader(item.location?.player)
  return (
    <SpecimenSheet
      title={t('help.guide.title', 'Guide')}
      story={t('help.guide.story', 'A local guide who knows the coasts and the paths: with him, the Beagle goes where you need it.')}
      actions={<GuideActions closeDialog={closeDialog} />}
    >
      <SheetSection title={t('help.guide.hire', 'Hire a Guide')}>
        <SheetLine icon={<SheetIcon src={guide} round />} now={notebook && t('help.guide.count', { defaultValue: 'You have {count} of 2.', count: notebook.guides.length })}>
          <Trans i18nKey="help.guide.how" defaults="The animals and characters with a Guide <icons>icon</icons> hire one. You may never have more than 2." components={{ icons: <TopicLink topic={HelpTopic.TileIcons} /> }} />
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.guide.use', 'Use a Guide')}>
        <SheetLine icon={<SheetIcon src={beagle} />}>
          {t('help.guide.sail', 'Sail: at the start of your turn, move the Beagle one space back or forward, then play as usual.')}
        </SheetLine>
        <SheetLine icon={<SheetIcon src={beagle} />}>
          {t('help.guide.probe', 'Probe: at the start of your turn, put the 3 tiles facing the Beagle under the draw pile and reveal 3 new ones.')}
        </SheetLine>
        <SheetLine>{t('help.guide.once', 'A single Guide per turn; the Guide goes back to the board.')}</SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

export const CompassHelp: FC<MaterialHelpProps> = ({ item }) => {
  const { t } = useTranslation()
  const { notebook, score } = useReader(item.location?.player)
  return (
    <SpecimenSheet title={t('help.compass.title', 'Compass')} story={t('help.compass.story', 'The cartographic surveys of the voyage: the more you have, the more your maps are worth.')}>
      <SheetSection title={t('help.compass.get', 'Survey')}>
        <SheetLine icon={<SheetIcon src={compass} />} now={notebook && t('help.compass.count', { defaultValue: 'You have {count} of 5.', count: notebook.compassCount })}>
          <Trans i18nKey="help.compass.how" defaults="The animals with a Compass <icons>icon</icons>, and John Henslow, give one. You may never have more than 5." components={{ icons: <TopicLink topic={HelpTopic.TileIcons} /> }} />
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.at-the-end', 'At the end of the game')}>
        <SheetLine icon={<SheetIcon src={chart} />} now={score && t('help.chart.score', { defaultValue: 'Now: {vp} VP.', vp: score.chart })}>
          <Trans i18nKey="help.compass.end" defaults="Chart: Compasses × visible Chart <icons>icons</icons>." components={{ icons: <TopicLink topic={HelpTopic.TileIcons} /> }} />
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

export const PublicationHelp: FC<MaterialHelpProps> = ({ item }) => {
  const { t } = useTranslation()
  const { notebook } = useReader(item.location?.player)
  return (
    <SpecimenSheet title={t('help.publication.title', 'Publication')} story={t('help.publication.story', 'Your findings, published in the journals of the Royal Society of London.')}>
      <SheetSection title={t('help.publication.write', 'Write a Publication')}>
        <SheetLine icon={<SheetIcon src={publication} />} now={notebook && t('help.publication.count', { defaultValue: 'You wrote {count}.', count: notebook.publications.length })}>
          <Trans
            i18nKey="help.publication.how"
            defaults="Each time you fill the 4 spaces of an <eco>ecosystem</eco> or a <cls>class</cls> (a column or a row of your notebook), take a Publication. Only once per row and per column."
            components={{ eco: <TopicLink topic={HelpTopic.Ecosystems} />, cls: <TopicLink topic={HelpTopic.AnimalClasses} /> }}
          />
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.at-the-end', 'At the end of the game')}>
        <SheetLine icon={<SheetIcon src={publication} />}><Trans i18nKey="help.publication.end" defaults="{vp} VP per Publication; <chapter/> counts them too." values={{ vp: PUBLICATION_VP }} components={{ chapter: <ChapterLink theory={Theory.Recapitulation} /> }} /></SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

export const DarwinTokenHelp: FC<MaterialHelpProps> = ({ item }) => {
  const { t } = useTranslation()
  const owner = item.location?.player as PlayerColor | undefined
  const name = usePlayerName(owner)
  return (
    <SpecimenSheet
      title={t('help.darwin.title', 'Darwin token')}
      subtitle={owner !== undefined ? t('help.darwin.owner', { defaultValue: 'Held by {player}', player: name }) : undefined}
      story={t('help.darwin.story', 'Darwin himself takes an interest in your work: his esteem goes to whoever studied the last emblematic animal.')}
    >
      <SheetSection title={t('help.darwin.take', 'Take it')}>
        <SheetLine icon={<SheetIcon src={emblematic} />}><Trans
            i18nKey="help.darwin.how"
            defaults="Study an <icons>emblematic animal</icons> (a crown on the tile): take the Darwin token from whoever holds it."
            components={{ icons: <TopicLink topic={HelpTopic.TileIcons} /> }}
          /></SheetLine>
      </SheetSection>
      <SheetSection title={t('help.at-the-end', 'At the end of the game')}>
        <SheetLine icon={<SheetIcon src={darwin} />}>{t('help.darwin.end', { defaultValue: 'Whoever holds it scores {vp} VP.', vp: DARWIN_TOKEN_VP })}</SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

export const BeagleHelp: FC<MaterialHelpProps> = ({ closeDialog }) => {
  const { t } = useTranslation()
  return (
    <SpecimenSheet
      title={t('help.beagle.title', 'The Beagle')}
      story={t('help.beagle.story', 'HMS Beagle, the brig of the Royal Navy that carried Darwin around the world from 1831 to 1836.')}
      actions={<GuideActions closeDialog={closeDialog} />}
    >
      <SheetSection title={t('help.beagle.voyage', 'Voyage of the Beagle')}>
        <SheetLine icon={<SheetIcon src={beagle} />}>{t('help.beagle.facing', 'You choose one of the 3 tiles facing the Beagle, in the row or column in front of it.')}</SheetLine>
        <SheetLine icon={<SheetIcon src={beagle} />}>{t('help.beagle.moves', 'Then it sails forward, following the arrows, as many spaces as the distance of the tile you took (1, 2 or 3).')}</SheetLine>
        <SheetLine icon={<SheetIcon src={guide} round />}><Trans i18nKey="help.beagle.guide" defaults="With a <guide>Guide</guide>, you may first Sail it one space, or Probe the 3 tiles facing it." components={{ guide: <PieceLink type={MaterialType.Guide} id={1} /> }} /></SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}
