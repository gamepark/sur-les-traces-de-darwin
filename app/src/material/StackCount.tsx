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

/** How many animals were studied on a space of a notebook, on a slip of paper like the other counters */
export const StackCount: FC<{ location: Location }> = ({ location }) => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const count = new NotebookHelper(rules.game, location.player as PlayerColor).countSpace(location.x!, location.y!)
  const pile = rules
    .material(MaterialType.Tile)
    .location((l) => l.type === LocationType.AnimalSpace && l.player === location.player && l.x === location.x && l.y === location.y)
  const playedDown = usePlayedDown(pile)
  return (
    <span css={[countLabelCss, playedDown && playedDownCss]}>
      <small css={timesCss}>×</small>
      <span css={figureCss(count)}>{count}</span>
    </span>
  )
}
