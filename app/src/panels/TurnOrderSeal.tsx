import { css } from '@emotion/react'
import { useRules } from '@gamepark/react-game'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { sealEdge, sealRing, sealWax } from '../material/sealStyles'

/**
 * The place of the naturalist in the turn order (validated mockup S1): a wax seal pressed with its number, between
 * the avatar and the name. The naturalists play in the order of the players of the game, the first one first.
 */
export const TurnOrderSeal: FC<{ player: PlayerColor }> = ({ player }) => {
  const { t } = useTranslation()
  const rank = useRules<SurLesTracesDeDarwinRules>()!.players.indexOf(player) + 1
  return (
    <span css={sealCss} title={t('band.order', { defaultValue: 'Plays in position {rank}', rank })}>
      <span css={numeralCss}>{rank}</span>
    </span>
  )
}

const sealCss = css`
  position: relative;
  display: inline-grid;
  place-items: center;
  width: 1.25em;
  height: 1.25em;
  flex-shrink: 0;
  filter: drop-shadow(0 0.04em 0.06em rgba(0, 0, 0, 0.55));

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: ${sealWax};
    clip-path: ${sealEdge};
  }

  /* The ring pressed in the wax */
  &::after {
    content: '';
    position: absolute;
    inset: 0.2em;
    border-radius: 50%;
    box-shadow: ${sealRing};
  }
`

const numeralCss = css`
  position: relative;
  z-index: 1;
  font-family: 'Mulish', sans-serif;
  font-weight: 800;
  font-size: 0.55em;
  line-height: 1;
  color: #f8e7cc;
  text-shadow: 0 -0.04em 0 rgba(0, 0, 0, 0.5);
`
