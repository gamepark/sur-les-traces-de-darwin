import { useRules } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { NotebookHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/NotebookHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { countLabelCss, figuresCss, timesCss } from './countStyles'
import { playedDownCss, usePlayedDown } from './usePlayedDown'

/** The number of Publications piled in a notebook, on a slip of paper */
export const PublicationCount: FC<{ location: Location }> = ({ location }) => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const pile = new NotebookHelper(rules.game, location.player as PlayerColor).publications
  const count = pile.length
  const playedDown = usePlayedDown(pile)
  return (
    <span css={[countLabelCss, playedDown && playedDownCss]}>
      <small css={timesCss}>×</small>
      <span css={figuresCss}>{count}</span>
    </span>
  )
}
