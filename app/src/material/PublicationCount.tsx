import { useRules } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { NotebookHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { countLabelCss, figureCss, timesCss } from './countStyles'

/** The number of Publications of a pile (a notebook, or the supply of the Journey board), on a slip of paper */
export const PublicationCount: FC<{ location: Location }> = ({ location }) => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const count =
    location.player !== undefined
      ? new NotebookHelper(rules.game, location.player as PlayerColor).publications.length
      : rules.material(MaterialType.Publication).location(LocationType.PublicationSupply).length
  return (
    <span css={countLabelCss}>
      <small css={timesCss}>×</small>
      <span css={figureCss(count)}>{count}</span>
    </span>
  )
}
