import { css } from '@emotion/react'
import { useRules } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { countLabelCss, figureCss, timesCss } from './countStyles'

/** The number of Theories in a draw pile of the Journey board (location.id), on the slip of the counters */
export const TheoryDeckCount: FC<{ location: Location }> = ({ location }) => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const count = rules.material(MaterialType.Theory).location((l) => l.type === LocationType.TheoryDeck && l.id === location.id).length
  return (
    <span css={[countLabelCss, theoryCss]}>
      <small css={timesCss}>×</small>
      <span css={figureCss(count)}>{count}</span>
    </span>
  )
}

const theoryCss = css`
  font-size: 0.95em;
`
