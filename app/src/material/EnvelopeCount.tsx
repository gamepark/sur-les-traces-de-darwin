import { useRules } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { EnglandHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/EnglandHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { countLabelCss, figuresCss, timesCss } from './countStyles'
import { playedDownCss, usePlayedDown } from './usePlayedDown'

/** How many Envelopes a naturalist has, on the slip of paper of the piles of animals (StackCount) */
export const EnvelopeCount: FC<{ location: Location }> = ({ location }) => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const envelopes = new EnglandHelper(rules.game).envelopes(location.player as PlayerColor)
  const playedDown = usePlayedDown(envelopes)
  return (
    <span css={[countLabelCss, playedDown && playedDownCss]}>
      <small css={timesCss}>×</small>
      <span css={figuresCss}>{envelopes.getQuantity()}</span>
    </span>
  )
}
