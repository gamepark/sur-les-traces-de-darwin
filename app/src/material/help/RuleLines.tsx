import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Theory } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import { MAX_COMPASSES, MAX_GUIDES } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { PUBLICATION_VP } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/ScoreHelper'
import { FC, ReactNode } from 'react'
import { Trans } from 'react-i18next'
import chart from '../../images/icons/chart.webp'
import guideIcon from '../../images/icons/guide-icon.jpg'
import compass from '../../images/tokens/compass.webp'
import publication from '../../images/tokens/publication-1.webp'
import { ChapterLink, PieceLink, TopicLink } from './HelpLink'
import { HelpTopic } from './helpTopics'
import { SheetIcon, SheetLine } from './SpecimenSheet'
import { TileIconLink } from './TileIconLink'

/**
 * The rules of the game told the same way in every help that needs them: one component and one text per rule. Each help
 * gives what it means now, for its reader, in `now`.
 */
type RuleLineProps = { now?: ReactNode }

/** Charting (rulebook p. 11): Compasses × visible Chart icons */
export const ChartRule: FC<RuleLineProps> = ({ now }) => (
  <SheetLine icon={<SheetIcon src={chart} />} now={now}>
    <Trans
      i18nKey="help.rule.chart"
      defaults="Charting: your <compass>Compasses</compass> × the <icon/> visible in your notebook = VP."
      components={{ compass: <PieceLink type={MaterialType.Compass} />, icon: <TileIconLink icon="chart" /> }}
    />
  </SheetLine>
)

/** A Compass for each animal marked with one (p. 7), 5 at most */
export const CompassRule: FC<RuleLineProps> = ({ now }) => (
  <SheetLine icon={<SheetIcon src={compass} />} now={now}>
    <Trans
      i18nKey="help.rule.compass"
      defaults="Each animal marked <icon/>, and John Henslow, gives a <compass>Compass</compass>: {max} at most in your notebook."
      values={{ max: MAX_COMPASSES }}
      components={{ compass: <PieceLink type={MaterialType.Compass} />, icon: <TileIconLink icon="compass" /> }}
    />
  </SheetLine>
)

/** A Guide for each Guide icon of the tile studied (p. 7), 2 at most */
export const GuideRule: FC<RuleLineProps> = ({ now }) => (
  <SheetLine icon={<SheetIcon src={guideIcon} oval />} now={now}>
    <Trans
      i18nKey="help.rule.guide"
      defaults="Each <icon/> of an animal or a character hires a <guide>Guide</guide>: {max} at most, to Sail or Probe later."
      values={{ max: MAX_GUIDES }}
      components={{ guide: <PieceLink type={MaterialType.Guide} id={1} />, icon: <TileIconLink icon="guide" /> }}
    />
  </SheetLine>
)

/** A Publication for each row or column filled for the first time (p. 10) */
export const PublicationRule: FC<RuleLineProps> = ({ now }) => (
  <SheetLine icon={<SheetIcon src={publication} />} now={now}>
    <Trans
      i18nKey="help.rule.publication"
      defaults="Fill the 4 spaces of a row (a <cls>class</cls>) or of a column (an <eco>ecosystem</eco>): write a <piece>Publication</piece>. Only once per row and per column."
      components={{ cls: <TopicLink topic={HelpTopic.AnimalClasses} />, eco: <TopicLink topic={HelpTopic.Ecosystems} />, piece: <PieceLink type={MaterialType.Publication} id={1} /> }}
    />
  </SheetLine>
)

/** What the Publications are worth at the end */
export const PublicationScoreRule: FC<RuleLineProps> = ({ now }) => (
  <SheetLine icon={<SheetIcon src={publication} />} now={now}>
    <Trans
      i18nKey="help.publication.end"
      defaults="{vp} VP per Publication; <chapter/> counts them too."
      values={{ vp: PUBLICATION_VP }}
      components={{ chapter: <ChapterLink theory={Theory.Recapitulation} /> }}
    />
  </SheetLine>
)
