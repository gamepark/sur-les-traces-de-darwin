import { css } from '@emotion/react'
import { ItemContext, TokenDescription } from '@gamepark/react-game'
import { isMoveItemType, isMoveItemTypeAtOnce, MaterialItem, MaterialMove } from '@gamepark/rules-api'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { BEAGLE_SPACES } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/JourneyHelper'
import { Trans } from 'react-i18next'
import { getBeagleOutside, getBeagleSpaceCoordinates } from '../locators/TableLayout'
import beagle from '../images/tokens/beagle.webp'
import guide from '../images/tokens/guide-1.jpg'
import { BeagleHelp } from './help/TokenHelps'
import { guideIcon } from './guideIcon'
import { SealButton } from './SealButton'

/** The Beagle figure (42 mm, its wood shadow baked in the image) shown at 80 %, to sail between the grid and the Theories */
export class BeagleDescription extends TokenDescription {
  width = 3.62
  height = 2.75
  image = beagle
  transparency = true
  menuAlwaysVisible = true
  help = BeagleHelp

  /** Turned about (see BeagleSpaceLocator), the figure shows its mirrored face rather than nothing */
  getItemExtraCss() {
    return visibleBackCss
  }

  /**
   * Use the Guide just discarded (rulebook p. 9): Sail one space forward or back (a button on each space), or Probe the
   * 3 facing tiles. The Guide is already spent: no confirmation.
   */
  getItemMenu(item: MaterialItem, context: ItemContext, legalMoves: MaterialMove[]) {
    const sails = legalMoves.filter(isMoveItemType(MaterialType.Beagle))
    const probe = legalMoves.find(isMoveItemTypeAtOnce(MaterialType.Tile))
    if (!sails.length && !probe) return null
    const space = item.location.x!
    const from = getBeagleSpaceCoordinates(space, context)
    const outside = getBeagleOutside(space)
    return (
      <>
        {sails.map((move) => {
          const to = getBeagleSpaceCoordinates(move.location.x!, context)
          const forward = move.location.x === (space + 1) % BEAGLE_SPACES
          return (
            <SealButton
              key={move.location.x}
              move={move}
              x={to.x - from.x}
              y={to.y - from.y}
              label={forward ? <Trans i18nKey="button.sail-forward" defaults="Forward" /> : <Trans i18nKey="button.sail-back" defaults="Back" />}
              labelPosition={sailLabelPosition(move.location.x!, to.x - from.x)}
            >
              <img src={guide} css={guideIcon} alt="" />
            </SealButton>
          )
        })}
        {probe && (
          <SealButton move={probe} x={outside.x * 3.2} y={outside.y * 2.6} labelPosition={outside.x < 0 ? 'left' : 'right'} label={<Trans i18nKey="button.probe" defaults="Probe" />}>
            <img src={guide} css={guideIcon} alt="" />
          </SealButton>
        )}
      </>
    )
  }
}

/** The label of a Sail button points away from the board: right on the right column, left on the left one, along the way on the rows */
const sailLabelPosition = (space: number, dx: number) => {
  const side = Math.floor(space / 3)
  if (side === 1) return 'right'
  if (side === 3) return 'left'
  return dx < 0 ? 'left' : 'right'
}

const visibleBackCss = css`
  &&,
  &&::before,
  &&::after,
  && *,
  && *::before,
  && *::after {
    backface-visibility: visible;
  }
`

export const beagleDescription = new BeagleDescription()
