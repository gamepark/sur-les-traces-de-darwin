import { css } from '@emotion/react'
import { Dialog, PlayMoveButton, ThemeButton } from '@gamepark/react-game'
import { MaterialMove } from '@gamepark/rules-api'
import { FC, useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import guide from '../images/tokens/guide-1.jpg'
import { guideIcon } from './guideIcon'
import { SealButton } from './SealButton'

type ProbeSealProps = {
  move: MaterialMove
  x: number
  y: number
  labelPosition: 'left' | 'right'
}

/**
 * Probe (rulebook p. 9) spends a Guide and sends the 3 facing tiles under the draw pile, for good: its seal asks for a
 * confirmation before the move is played
 */
export const ProbeSeal: FC<ProbeSealProps> = ({ move, x, y, labelPosition }) => {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  return (
    <>
      <SealButton onClick={() => setOpen(true)} x={x} y={y} labelPosition={labelPosition} label={<Trans i18nKey="button.probe" defaults="Probe" />}>
        <img src={guide} css={guideIcon} alt="" />
      </SealButton>
      <Dialog open={open} onBackdropClick={() => setOpen(false)} css={dialogCss}>
        <p>
          <Trans
            i18nKey="probe.confirm"
            defaults="Spend a Guide to put the 3 tiles facing the Beagle under the draw pile? 3 new tiles take their place."
          />
        </p>
        <div css={buttonsCss}>
          <ThemeButton onClick={() => setOpen(false)}>{t('probe.cancel', 'Cancel')}</ThemeButton>
          <PlayMoveButton move={move} onPlay={() => setOpen(false)}>
            <Trans i18nKey="button.probe" defaults="Probe" />
          </PlayMoveButton>
        </div>
      </Dialog>
    </>
  )
}

const dialogCss = css`
  max-width: 40em;
  padding: 1em 1.5em;
  font-size: 3em;

  p {
    margin: 0 0 1em;
  }
`

const buttonsCss = css`
  display: flex;
  justify-content: space-between;
  gap: 1em;
`
