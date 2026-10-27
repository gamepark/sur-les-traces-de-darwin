import { css } from '@emotion/react'
import { useRules } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { NotebookHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { fellFont, wax } from '../theme/logbook'
import { slipCss } from './sealStyles'

/** The number of Publications of a notebook, on a slip of paper */
export const PublicationCount: FC<{ location: Location }> = ({ location }) => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const count = new NotebookHelper(rules.game, location.player as PlayerColor).publications.length
  return (
    <span css={slipLabelCss}>
      <small css={timesCss}>×</small>
      <span css={figureCss(count)}>{count}</span>
    </span>
  )
}

const slipLabelCss = css`
  ${slipCss};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.05em;
  padding: 0 0.35em 0 0.15em;
  line-height: 1;
  width: 100%;
  height: 100%;
  color: ${wax};
  font-family: ${fellFont};
  font-size: 0.85em;
  box-shadow: 0 0.04em 0.12em rgba(60, 38, 10, 0.3);
`

/** The sign stays small, so that the number has room */
const timesCss = css`
  font-size: 0.65em;
`

/**
 * The old-style figures of the logbook serif are not on one line: 3, 4, 5, 7 and 9 hang below it, the others sit on it.
 * The hanging ones are lifted to look centred in the slip, like the others.
 */
const figureCss = (count: number) => ([3, 4, 5, 7, 9].includes(count) ? hangingCss : undefined)

const hangingCss = css`
  display: inline-block;
  translate: 0 -0.12em;
`
