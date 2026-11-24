import { useRules } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { NotebookHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { countLabelCss, figureCss, timesCss } from './countStyles'
import { playedDownCss, usePlayedDown } from './usePlayedDown'

/** The number of Publications of a pile (a notebook, or the supply of the Journey board), on a slip of paper */
export const PublicationCount: FC<{ location: Location }> = ({ location }) => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const pile =
    location.player !== undefined
      ? new NotebookHelper(rules.game, location.player as PlayerColor).publications
      : rules.material(MaterialType.Publication).location(LocationType.PublicationSupply)
  const count = pile.length
  const playedDown = usePlayedDown(pile)
  return (
    <span css={[countLabelCss, playedDown && playedDownCss]}>
      <small css={timesCss}>×</small>
      <span css={figureCss(count)}>{count}</span>
    </span>
  )
}
