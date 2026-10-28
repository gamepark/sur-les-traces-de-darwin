import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Theory } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import { MAX_COMPASSES, MAX_GUIDES } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { css } from '@emotion/react'
import { FC, ReactNode } from 'react'
import { Trans } from 'react-i18next'
import chart from '../../images/icons/chart.webp'
import guideIcon from '../../images/icons/guide-icon.jpg'
import compass from '../../images/tokens/compass.webp'
import publication from '../../images/tokens/publication-1.webp'
import { pieceIcons } from './PieceIcons'
import { ChapterLink, PieceLink, TopicLink } from './HelpLink'
import { HelpTopic } from './helpTopics'
import { SheetIcon, SheetLine } from './SpecimenSheet'
import { TileIconLink } from './TileIconLink'

/**
 * The rules of the game told the same way in every help that needs them: one component and one text per rule. Each help
 * gives what it means now, for its reader, in `now`.
 */
type RuleLineProps = { now?: ReactNode }

/** The Compass token drawn in a sentence rather than named, opening its help */
export const CompassLink: FC = () => (
  <PieceLink type={MaterialType.Compass} bare>
    <img src={compass} alt="" css={inlineTokenCss} />
  </PieceLink>
)

/* The framework shrinks the images of a help text: && passes it */
const inlineTokenCss = css`
  && {
    height: 1.35em;
    width: auto;
    top: 0;
    margin: 0 0.1em;
    vertical-align: -0.3em;
  }
`

/** Chart (rulebook p. 11): Compasses × visible Chart icons */
export const ChartRule: FC<RuleLineProps> = ({ now }) => (
  <SheetLine icon={<SheetIcon src={chart} />} now={now}>
    <Trans
      i18nKey="help.rule.chart"
      defaults="Chart: your <compass/> × the <icon/> visible in your notebook = VP."
      components={{ ...pieceIcons(), icon: <TileIconLink icon="chart" /> }}
    />
  </SheetLine>
)

/** A Compass for each animal marked with one (p. 7), 5 at most */
export const CompassRule: FC<RuleLineProps> = ({ now }) => (
  <SheetLine icon={<SheetIcon src={compass} />} now={now}>
    <Trans
      i18nKey="help.rule.compass"
      defaults="Each animal marked <icon/>, and <henslow>John Henslow</henslow>, gives a <piece>Compass</piece>: {max} at most in your notebook."
      values={{ max: MAX_COMPASSES }}
      components={{ ...pieceIcons(), piece: <PieceLink type={MaterialType.Compass} />, icon: <TileIconLink icon="compass" /> }}
    />
  </SheetLine>
)

/** A Guide for each Guide icon of the tile studied (p. 7), 2 at most */
export const GuideRule: FC<RuleLineProps> = ({ now }) => (
  <SheetLine icon={<SheetIcon src={guideIcon} oval />} now={now}>
    <Trans
      i18nKey="help.rule.guide"
      defaults="Each <icon/> of an animal or a character hires a <piece>Guide</piece>: {max} at most, to Sail or Probe later."
      values={{ max: MAX_GUIDES }}
      components={{ piece: <PieceLink type={MaterialType.Guide} id={1} />, icon: <TileIconLink icon="guide" /> }}
    />
  </SheetLine>
)

/** A Publication for each row or column filled for the first time (p. 10) */
export const PublicationRule: FC<RuleLineProps> = ({ now }) => (
  <SheetLine icon={<SheetIcon src={publication} />} now={now}>
    <Trans
      i18nKey="help.rule.publication"
      defaults="Fill the 4 spaces of a row (a <cls>class</cls>) or of a column (an <eco>ecosystem</eco>): write a <piece>Publication</piece>. Only once per row and per column."
      components={{ piece: <PieceLink type={MaterialType.Publication} id={1} />, cls: <TopicLink topic={HelpTopic.AnimalClasses} />, eco: <TopicLink topic={HelpTopic.Ecosystems} /> }}
    />
  </SheetLine>
)

/** What the Publications are worth at the end */
export const PublicationScoreRule: FC<RuleLineProps> = ({ now }) => (
  <SheetLine icon={<SheetIcon src={publication} />} now={now}>
    <Trans
      i18nKey="help.publication.end"
      defaults="Each Publication scores 5 VP at the end of the game; <chapter/> counts them too."
      components={{ ...pieceIcons(), chapter: <ChapterLink theory={Theory.Recapitulation} /> }}
    />
  </SheetLine>
)
