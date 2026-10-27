import { LocationHelpProps, usePlayerId, usePlayerName, useRules } from '@gamepark/react-game'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Theory } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { MAX_COMPASSES, MAX_GUIDES, NotebookHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { PUBLICATION_VP, ScoreHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/ScoreHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import chart from '../../images/icons/chart.webp'
import beagle from '../../images/tokens/beagle.webp'
import compass from '../../images/tokens/compass.webp'
import publication from '../../images/tokens/publication-1.webp'
import guide from '../../images/tokens/guide-1.jpg'
import { GuideActions } from './HelpActions'
import { ChapterLink, PieceLink, TopicLink } from './HelpLink'
import { HelpTopic, NotebookReminder } from './helpTopics'
import { SheetIcon, SheetLine, SheetSection, SpecimenSheet } from './SpecimenSheet'

/** The help of a rule reminder printed at the foot of a notebook */
export const NotebookReminderHelp: FC<LocationHelpProps> = ({ location, closeDialog }) => {
  const player = location.player as PlayerColor
  switch (location.id as NotebookReminder) {
    case NotebookReminder.Guides:
      return <GuidesReminderHelp player={player} closeDialog={closeDialog} />
    case NotebookReminder.Chart:
      return <ChartReminderHelp player={player} />
    default:
      return <PublicationReminderHelp player={player} />
  }
}

/** Whose notebook it is, said in the lines about the present */
const useOwner = (player: PlayerColor) => {
  const me = usePlayerId<PlayerColor>()
  const name = usePlayerName(player)
  return { mine: player === me, name }
}

const GuidesReminderHelp: FC<{ player: PlayerColor; closeDialog: () => void }> = ({ player, closeDialog }) => {
  const { t } = useTranslation()
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const { mine, name } = useOwner(player)
  const guides = new NotebookHelper(rules.game, player).guides.length
  const guideLink = { guide: <PieceLink type={MaterialType.Guide} id={1} /> }
  return (
    <SpecimenSheet
      title={t('help.reminder.guides', 'Using a Guide')}
      subtitle={t('help.reminder.subtitle', 'Reminder printed in the notebook')}
      actions={mine && <GuideActions closeDialog={closeDialog} />}
    >
      <SheetSection title={t('help.reminder.guides.when', 'At the start of your turn')}>
        <SheetLine
          icon={<SheetIcon src={guide} round />}
          now={mine ? t('help.guide.count', { defaultValue: 'You have {count} of 2.', count: guides }) : t('help.guide.count.other', { defaultValue: '{player} has {count} of 2.', player: name, count: guides })}
        >
          <Trans i18nKey="help.reminder.guides.spend" defaults="You may give back one <guide>Guide</guide> to the board, a single one per turn ({max} at most in your notebook)." values={{ max: MAX_GUIDES }} components={guideLink} />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={beagle} />}>{t('help.guide.sail', 'Sail: at the start of your turn, move the Beagle one space back or forward, then play as usual.')}</SheetLine>
        <SheetLine icon={<SheetIcon src={beagle} />}>{t('help.guide.probe', 'Probe: at the start of your turn, put the 3 tiles facing the Beagle under the draw pile and reveal 3 new ones.')}</SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

const ChartReminderHelp: FC<{ player: PlayerColor }> = ({ player }) => {
  const { t } = useTranslation()
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const { mine, name } = useOwner(player)
  const compasses = new NotebookHelper(rules.game, player).compassCount
  const vp = new ScoreHelper(rules.game, player).chart
  return (
    <SpecimenSheet title={t('help.reminder.chart', 'Charting')} subtitle={t('help.reminder.subtitle', 'Reminder printed in the notebook')}>
      <SheetSection title={t('help.at-the-end', 'At the end of the game')}>
        <SheetLine
          icon={<SheetIcon src={chart} />}
          now={mine ? t('help.reminder.chart.now', { defaultValue: 'Now: {vp} VP for you.', vp }) : t('help.reminder.chart.now.other', { defaultValue: 'Now: {vp} VP for {player}.', vp, player: name })}
        >
          <Trans
            i18nKey="help.reminder.chart.rule"
            defaults="Your Compasses × the <icons>Chart icons</icons> visible in your notebook = VP."
            components={{ icons: <TopicLink topic={HelpTopic.TileIcons} /> }}
          />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={compass} />} now={t('help.reminder.compasses', { defaultValue: '{count, plural, one {# Compass} other {# Compasses}} of {max}.', count: compasses, max: MAX_COMPASSES })}>
          <Trans
            i18nKey="help.reminder.chart.compass"
            defaults="Each animal with a Compass icon gives one, laid on these spaces: {max} at most. See the <compass>Compass</compass>."
            values={{ max: MAX_COMPASSES }}
            components={{ compass: <PieceLink type={MaterialType.Compass} /> }}
          />
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

const PublicationReminderHelp: FC<{ player: PlayerColor }> = ({ player }) => {
  const { t } = useTranslation()
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const { mine, name } = useOwner(player)
  const count = new NotebookHelper(rules.game, player).publications.length
  return (
    <SpecimenSheet title={t('help.reminder.publications', 'Publications')} subtitle={t('help.reminder.subtitle', 'Reminder printed in the notebook')}>
      <SheetSection title={t('help.reminder.publications.write', 'Write a Publication')}>
        <SheetLine
          icon={<SheetIcon src={publication} />}
          now={mine ? t('help.publication.count', { defaultValue: 'You wrote {count}.', count }) : t('help.publication.count.other', { defaultValue: '{player} wrote {count}.', player: name, count })}
        >
          <Trans
            i18nKey="help.reminder.publications.rule"
            defaults="Fill the 4 spaces of a row (a <cls>class</cls>) or of a column (an <eco>ecosystem</eco>): write a <piece>Publication</piece>, laid on this book. Only once per row and per column."
            components={{ cls: <TopicLink topic={HelpTopic.AnimalClasses} />, eco: <TopicLink topic={HelpTopic.Ecosystems} />, piece: <PieceLink type={MaterialType.Publication} id={1} /> }}
          />
        </SheetLine>
      </SheetSection>
      <SheetSection title={t('help.at-the-end', 'At the end of the game')}>
        <SheetLine icon={<SheetIcon src={publication} />}>
          <Trans i18nKey="help.publication.end" defaults="{vp} VP per Publication; <chapter/> counts them too." values={{ vp: PUBLICATION_VP }} components={{ chapter: <ChapterLink theory={Theory.Recapitulation} /> }} />
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}
