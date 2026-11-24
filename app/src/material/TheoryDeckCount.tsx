import { css } from '@emotion/react'
import { useRules } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { countLabelCss, figureCss, timesCss } from './countStyles'
import { playedDownCss, usePlayedDown } from './usePlayedDown'

/** The number of Theories in a draw pile of the Journey board (location.id), on the slip of the counters */
export const TheoryDeckCount: FC<{ location: Location }> = ({ location }) => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const pile = rules.material(MaterialType.Theory).location((l) => l.type === LocationType.TheoryDeck && l.id === location.id)
  const count = pile.length
  const playedDown = usePlayedDown(pile)
  return (
    <span css={[countLabelCss, theoryCss, playedDown && playedDownCss]}>
      <small css={timesCss}>×</small>
      <span css={figureCss(count)}>{count}</span>
    </span>
  )
}

const theoryCss = css`
  font-size: 0.95em;
`
