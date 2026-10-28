import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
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
import { PublicationShelf } from './PublicationShelf'
import { TileIconLink } from './TileIconLink'
import { PieceLink } from './HelpLink'
import { ChartRule, CompassRule, GuideRule, PublicationRule, PublicationScoreRule } from './RuleLines'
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
        <GuideRule now={notebook && t('help.guide.count', { defaultValue: 'You have {count} of 2.', count: notebook.guides.length })} />
      </SheetSection>
      <SheetSection title={t('help.guide.use', 'Use a Guide')}>
        <SheetLine icon={<SheetIcon src={beagle} />}>
          {t('help.guide.sail', 'Sail: at the start of your turn, move the Beagle one space back or forward, then play as usual.')}
        </SheetLine>
        <SheetLine icon={<SheetIcon src={beagle} />}>
          {t('help.guide.probe', 'Probe: at the start of your turn, put the 3 tiles facing the Beagle under the draw pile and reveal 3 new ones.')}
        </SheetLine>
        <SheetLine>
          <Trans i18nKey="help.guide.once" defaults="A single <guide/> per turn; it goes back to the board." components={pieceIcons()} />
        </SheetLine>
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
        <CompassRule now={notebook && t('help.compass.count', { defaultValue: 'You have {count} of 5.', count: notebook.compassCount })} />
      </SheetSection>
      <SheetSection title={t('help.at-the-end', 'At the end of the game')}>
        <ChartRule now={score && t('help.chart.score', { defaultValue: 'Now: {vp} VP.', vp: score.chart })} />
      </SheetSection>
    </SpecimenSheet>
  )
}

export const PublicationHelp: FC<MaterialHelpProps> = ({ item }) => {
  const { t } = useTranslation()
  const { rules, notebook } = useReader(item.location?.player)
  const supply = rules.material(MaterialType.Publication).location(LocationType.PublicationSupply).length
  return (
    <SpecimenSheet
      title={t('help.publication.title', 'Publication')}
      subtitle={t('help.publication.supply', { defaultValue: '{count, plural, =0 {No Publication left on the board} one {# Publication left on the board} other {# Publications left on the board}}', count: supply })}
      story={t('help.publication.story', 'Your findings, published in the journals of the Royal Society of London.')}>
      {item.location?.type === LocationType.PublicationSpace && <PublicationShelf player={item.location.player as PlayerColor} />}
      <SheetSection title={t('help.publication.write', 'Write a Publication')}>
        <PublicationRule now={notebook && t('help.publication.count', { defaultValue: 'You wrote {count}.', count: notebook.publications.length })} />
      </SheetSection>
      <SheetSection title={t('help.at-the-end', 'At the end of the game')}>
        <PublicationScoreRule />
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
      title={t('help.darwin.title', 'Darwin token')}
      subtitle={owner !== undefined ? t('help.darwin.owner', { defaultValue: 'Held by {player}', player: name }) : undefined}
      story={t('help.darwin.story', 'Darwin himself takes an interest in your work: his esteem goes to whoever studied the last emblematic animal.')}
    >
      <SheetSection title={t('help.darwin.take', 'Take it')}>
        <SheetLine icon={<SheetIcon src={emblematic} />}><Trans
            i18nKey="help.darwin.how"
            defaults="Study an emblematic animal (<icon/> on the tile): take the <darwin/> from whoever holds it."
            components={{ ...pieceIcons(), icon: <TileIconLink icon="crown" /> }}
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
        <SheetLine icon={<SheetIcon src={guideIcon} oval />}><Trans i18nKey="help.beagle.guide" defaults="With a <guide>Guide</guide>, you may first Sail it one space, or Probe the 3 tiles facing it." components={{ guide: <PieceLink type={MaterialType.Guide} id={1} /> }} /></SheetLine>
      </SheetSection>
    </SpecimenSheet>
  )
}
