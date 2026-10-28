import { css } from '@emotion/react'
import { PlayMoveButton } from '@gamepark/react-game'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Theory } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import { MaterialMove } from '@gamepark/rules-api'
import { FC, Fragment, ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { wax } from '../../theme/logbook'
import { HelpTopic, materialHelp, topicHelp } from './helpTopics'
import { theoryChapter } from './labels'

/**
 * A word of a help that opens the help it refers to (a notion, a piece, a chapter), keeping the help displayed: the back
 * arrow of the dialog returns to it. Written in the red of the wax, underlined with dots.
 */
export const HelpLink: FC<{ move: MaterialMove; bare?: boolean; children?: ReactNode }> = ({ move, bare, children }) => (
  <PlayMoveButton css={[linkCss, bare && bareCss]} move={move} transient>
    {children}
  </PlayMoveButton>
)

/** A link to the help of a notion; bare around a badge, which is clickable as a whole */
export const TopicLink: FC<{ topic: HelpTopic; bare?: boolean; children?: ReactNode }> = ({ topic, bare, children }) => (
  <HelpLink move={topicHelp(topic)} bare={bare}>
    {children}
  </HelpLink>
)

/** A link to the help of a piece; bare around an icon, which is clickable as it is */
export const PieceLink: FC<{ type: MaterialType; id?: number; bare?: boolean; children?: ReactNode }> = ({ type, id, bare, children }) => (
  <HelpLink move={materialHelp(type, id)} bare={bare}>
    {children}
  </HelpLink>
)

/** A chapter named in a help ("Chapter XV") opens the help of that Theory */
export const ChapterLink: FC<{ theory: Theory }> = ({ theory }) => {
  const { t } = useTranslation()
  return <PieceLink type={MaterialType.Theory} id={theory}>{theoryChapter(t, theory)}</PieceLink>
}

/** Several chapters, each one a link to its Theory: "Chapters III, VII and XII" */
export const ChapterList: FC<{ theories: Theory[] }> = ({ theories }) => {
  const { t } = useTranslation()
  return (
    <>
      {theories.map((theory, index) => (
        <Fragment key={theory}>
          {index > 0 && (index === theories.length - 1 ? ` ${t('help.and', 'and')} ` : ', ')}
          <ChapterLink theory={theory} />
        </Fragment>
      ))}
    </>
  )
}

const linkCss = css`
  &&& {
    display: inline;
    margin: 0;
    padding: 0;
    border: 0;
    border-bottom: 0.08em dotted ${wax}99;
    border-radius: 0;
    background: none;
    box-shadow: none;
    color: ${wax};
    font: inherit;
    line-height: inherit;
    text-align: inherit;
    text-shadow: none;
    white-space: inherit;
    cursor: pointer;
  }

  &&&:hover,
  &&&:focus {
    background: none;
    border-bottom-style: solid;
    color: ${wax};
  }
`

/** A badge as a link: no underline, the badge darkens a little on hover */
const bareCss = css`
  &&& {
    border-bottom: 0;
  }

  &&&:hover > span,
  &&&:focus > span {
    background: #f6e7c8;
    box-shadow: inset 0 0 0 0.07em ${wax};
  }
`
