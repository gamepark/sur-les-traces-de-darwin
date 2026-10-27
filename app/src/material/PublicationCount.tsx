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
  return <span css={slipLabelCss}>×{count}</span>
}

const slipLabelCss = css`
  ${slipCss};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 0;
  color: ${wax};
  font-family: ${fellFont};
  font-size: 0.8em;
  box-shadow: 0 0.04em 0.12em rgba(60, 38, 10, 0.3);
`
