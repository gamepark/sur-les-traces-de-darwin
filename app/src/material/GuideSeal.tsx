import { MaterialMove } from '@gamepark/rules-api'
import { FC } from 'react'
import { Trans } from 'react-i18next'
import beagle from '../images/tokens/beagle.webp'
import { SealButton } from './SealButton'
import { css } from '@emotion/react'

/** Discard the Guide to use it (rulebook p. 9): the Beagle then offers to Sail or Probe */
export const GuideSeal: FC<{ move: MaterialMove }> = ({ move }) => (
  <SealButton move={move} y={1.75} label={<Trans i18nKey="button.use-guide" defaults="Use" />} labelPosition="right">
    <img src={beagle} css={beagleCss} alt="" />
  </SealButton>
)

const beagleCss = css`
  width: 1.15em;
`
