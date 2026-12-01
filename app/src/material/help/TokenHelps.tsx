import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { MaterialHelpProps, usePlayerId, usePlayerName, useRules } from '@gamepark/react-game'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { NotebookHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { DARWIN_TOKEN_VP, ScoreHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/ScoreHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import guideIcon from '../../images/icons/guide-icon.jpg'
import emblematic from '../../images/icons/emblematic.webp'
import beagle from '../../images/tokens/beagle.webp'
import darwin from '../../images/tokens/darwin.webp'
import { isCorrespondences } from '../../expansion'
import { DarwinWalkHelp } from './ExpansionHelps'
import { GuideActions } from './HelpActions'
import { pieceIcons } from './PieceIcons'
import { TileIconLink } from './TileIconLink'
import { PieceLink } from './HelpLink'
import { ChartRule, CompassRule, GuideRule } from './RuleLines'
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

export const GuideHelp: FC<MaterialHelpProps> = ({ item, itemIndex, closeDialog }) => {
  const { t } = useTranslation()
  const { notebook } = useReader(item.location?.player)
  return (
    <SpecimenSheet
      title={t('help.guide.title')}
      story={t('help.guide.story')}
      actions={<GuideActions itemIndex={itemIndex} closeDialog={closeDialog} />}
    >
      <SheetSection title={t('help.guide.hire')}>
        <GuideRule now={notebook && t('help.guide.count', { count: notebook.guides.length })} />
      </SheetSection>
      <SheetSection title={t('help.guide.use')}>
        <SheetLine icon={<SheetIcon src={beagle} />}>
          {t('help.guide.sail')}
        </SheetLine>
        <SheetLine icon={<SheetIcon src={beagle} />}>
          {t('help.guide.probe')}
        </SheetLine>
        <SheetLine>
          <Trans i18nKey="help.guide.once" components={pieceIcons()} />
        </SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

export const CompassHelp: FC<MaterialHelpProps> = ({ item }) => {
  const { t } = useTranslation()
  const { notebook, score } = useReader(item.location?.player)
  return (
    <SpecimenSheet title={t('help.compass.title')} story={t('help.compass.story')}>
      <SheetSection title={t('help.compass.get')}>
        <CompassRule now={notebook && t('help.compass.count', { count: notebook.compassCount })} />
      </SheetSection>
      <SheetSection title={t('help.at-the-end')}>
        <ChartRule now={score && t('help.chart.score', { vp: score.chart })} />
      </SheetSection>
    </SpecimenSheet>
  )
}

export const DarwinTokenHelp: FC<MaterialHelpProps> = (props) => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  // With the Correspondances expansion, the token walks on the England board and nobody holds it
  return isCorrespondences(rules) ? <DarwinWalkHelp /> : <DarwinHeldHelp {...props} />
}

const DarwinHeldHelp: FC<MaterialHelpProps> = ({ item }) => {
  const { t } = useTranslation()
  const owner = item.location?.player as PlayerColor | undefined
  const name = usePlayerName(owner)
  return (
    <SpecimenSheet
      title={t('help.darwin.title')}
      subtitle={owner !== undefined ? t('help.darwin.owner', { player: name }) : undefined}
      story={t('help.darwin.story')}
    >
      <SheetSection title={t('help.darwin.take')}>
        <SheetLine icon={<SheetIcon src={emblematic} />}><Trans
            i18nKey="help.darwin.how"
            components={{ ...pieceIcons(), icon: <TileIconLink icon="crown" /> }}
          /></SheetLine>
      </SheetSection>
      <SheetSection title={t('help.at-the-end')}>
        <SheetLine icon={<SheetIcon src={darwin} />}>{t('help.darwin.end', { vp: DARWIN_TOKEN_VP })}</SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}

export const BeagleHelp: FC<MaterialHelpProps> = ({ closeDialog }) => {
  const { t } = useTranslation()
  return (
    <SpecimenSheet
      title={t('help.beagle.title')}
      story={t('help.beagle.story')}
      actions={<GuideActions closeDialog={closeDialog} />}
    >
      <SheetSection title={t('help.beagle.voyage')}>
        <SheetLine icon={<SheetIcon src={beagle} />}>{t('help.beagle.facing')}</SheetLine>
        <SheetLine icon={<SheetIcon src={beagle} />}>{t('help.beagle.moves')}</SheetLine>
        <SheetLine icon={<SheetIcon src={guideIcon} oval />}><Trans i18nKey="help.beagle.guide" components={{ guide: <PieceLink type={MaterialType.Guide} id={1} /> }} /></SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}
