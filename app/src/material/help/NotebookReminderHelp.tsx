import { LocationHelpProps, usePlayerId, usePlayerName, useRules } from '@gamepark/react-game'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { MAX_COMPASSES, MAX_GUIDES, NotebookHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { ScoreHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/ScoreHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import guideIcon from '../../images/icons/guide-icon.jpg'
import beagle from '../../images/tokens/beagle.webp'
import { GuideActions } from './HelpActions'
import { PieceLink } from './HelpLink'
import { NotebookReminder } from './helpTopics'
import { ChartRule, CompassRule, PublicationRule, PublicationScoreRule } from './RuleLines'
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
      title={t('help.reminder.guides')}
      subtitle={t('help.reminder.subtitle')}
      actions={mine && <GuideActions closeDialog={closeDialog} />}
    >
      <SheetSection title={t('help.reminder.guides.when')}>
        <SheetLine
          icon={<SheetIcon src={guideIcon} oval />}
          now={mine ? t('help.guide.count', { count: guides }) : t('help.guide.count.other', { player: name, count: guides })}
        >
          <Trans i18nKey="help.reminder.guides.spend" values={{ max: MAX_GUIDES }} components={guideLink} />
        </SheetLine>
        <SheetLine icon={<SheetIcon src={beagle} />}>{t('help.guide.sail')}</SheetLine>
        <SheetLine icon={<SheetIcon src={beagle} />}>{t('help.guide.probe')}</SheetLine>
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
    <SpecimenSheet title={t('help.reminder.chart')} subtitle={t('help.reminder.subtitle')}>
      <SheetSection title={t('help.at-the-end')}>
        <ChartRule
          now={mine ? t('help.reminder.chart.now', { vp }) : t('help.reminder.chart.now.other', { vp, player: name })}
        />
        <CompassRule now={t('help.reminder.compasses', { count: compasses, max: MAX_COMPASSES })} />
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
    <SpecimenSheet title={t('help.reminder.publications')} subtitle={t('help.reminder.subtitle')}>
      <SheetSection title={t('help.reminder.publications.write')}>
        <PublicationRule
          now={mine ? t('help.publication.count', { count }) : t('help.publication.count.other', { player: name, count })}
        />
      </SheetSection>
      <SheetSection title={t('help.at-the-end')}>
        <PublicationScoreRule />
      </SheetSection>
    </SpecimenSheet>
  )
}
