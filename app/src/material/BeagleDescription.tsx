import { css } from '@emotion/react'
import { ItemContext, TokenDescription } from '@gamepark/react-game'
import { isMoveItemType, isMoveItemTypeAtOnce, MaterialItem, MaterialMove } from '@gamepark/rules-api'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Trans } from 'react-i18next'
import { getBeagleOutside, getBeagleSpaceCoordinates } from '../locators/TableLayout'
import beagle from '../images/tokens/beagle.webp'
import guide from '../images/tokens/guide-1.jpg'
import { BeagleHelp } from './help/TokenHelps'
import { SealButton } from './SealButton'

/** The Beagle figure (42 mm, its wood shadow baked in the image) shown at 80 %, to sail between the grid and the Theories */
export class BeagleDescription extends TokenDescription {
  width = 3.62
  height = 2.75
  image = beagle
  transparency = true
  menuAlwaysVisible = true
  help = BeagleHelp

  /** The buttons show what the Beagle can do: the white highlight of playable items would veil the cut-out figure */
  highlight() {
    return false
  }

  /**
   * The Beagle keeps its heading; after sailing back with a Guide it faces the other way (location.rotation), until it
   * moves forward again. Only the figure is mirrored, not its buttons, and it turns about smoothly.
   */
  getItemExtraCss(item: MaterialItem) {
    return [turnAboutCss, item.location.rotation && mirrored]
  }

  /** Use a Guide (rulebook p. 9): Sail one space back or forward (a button on each space), or Probe the 3 facing tiles */
  getItemMenu(item: MaterialItem, _context: ItemContext, legalMoves: MaterialMove[]) {
    const sails = legalMoves.filter(isMoveItemType(MaterialType.Beagle))
    const probe = legalMoves.find(isMoveItemTypeAtOnce(MaterialType.Tile))
    if (!sails.length && !probe) return null
    const space = item.location.x!
    const from = getBeagleSpaceCoordinates(space)
    const outside = getBeagleOutside(space)
    return (
      <>
        {sails.map((move) => {
          const to = getBeagleSpaceCoordinates(move.location.x!)
          return (
            <SealButton key={move.location.x} move={move} x={to.x - from.x} y={to.y - from.y} label={<Trans i18nKey="button.sail" defaults="Sail" />} labelPosition={sailLabelPosition(move.location.x!, to.x - from.x)}>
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

const turnAboutCss = css`
  > * > * {
    transition: scale 0.5s ease-in-out;

    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  }
`

const mirrored = css`
  > * > * {
    scale: -1 1;
    backface-visibility: visible;
  }
`

/** The Guide portrait is an oval printed on a JPG: the ellipse is drawn by the CSS */
const guideIcon = css`
  height: 1.05em;
  border-radius: 50%;
  box-shadow: 0 0 0 0.06em #f3c9a0;
`

export const beagleDescription = new BeagleDescription()
