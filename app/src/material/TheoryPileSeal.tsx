import { css } from '@emotion/react'
import { faArrowDown } from '@fortawesome/free-solid-svg-icons/faArrowDown'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useLegalMove, useMaterialContext } from '@gamepark/react-game'
import { Location, MaterialMove } from '@gamepark/rules-api'
import { FC } from 'react'
import { Trans } from 'react-i18next'
import type { TheoryPileDescription } from '../locators/JourneyLocators'
import { SealButton } from './SealButton'

/**
 * The seal of a Theory draw pile, the content of its place: it puts the chosen 7th Theory underneath (see
 * TheoryPileDescription).
 * The framework draws the buttons of the items upright; the place leans with its board, so the seal is set upright again,
 * or its text would blur.
 */
export const TheoryPileSeal: FC<{ location: Location }> = ({ location }) => {
  const context = useMaterialContext()
  const locator = context.locators[location.type]
  const description = locator?.getLocationDescription(location, context) as TheoryPileDescription | undefined
  const move = useLegalMove<MaterialMove>((move) => !!description?.isChosenTheoryMove(move, location, context))
  if (!move) return null
  return (
    <span css={uprightCss} style={{ rotate: `${-(locator?.getRotateZ(location, context) ?? 0)}deg` }}>
      <SealButton move={move} x={-2.4} y={0} labelPosition="left" label={<Trans i18nKey="button.return-theory.here" defaults="Under this pile" />}>
        <FontAwesomeIcon icon={faArrowDown} />
      </SealButton>
    </span>
  )
}

/**
 * From the centre of the pile, above its Theories. The framework lets the clicks go through a place that has nothing to do
 * on a click: the seal takes them back.
 */
const uprightCss = css`
  position: absolute;
  left: 50%;
  top: 50%;
  transform-style: preserve-3d;
  transform: translateZ(2em);
  pointer-events: auto;
`
