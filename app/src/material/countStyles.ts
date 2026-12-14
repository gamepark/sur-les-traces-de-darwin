import { css } from '@emotion/react'
import { fellFont, mulishFont, wax } from '../theme/logbook'
import { slipCss } from './sealStyles'

/** The slip of paper of the counters laid across a pile (Publications, Theory draw piles), like the one of the tile draw pile */
export const countLabelCss = css`
  ${slipCss};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.05em;
  padding: 0 0.45em 0 0.3em;
  line-height: 1;
  width: 100%;
  height: 100%;
  color: ${wax};
  font-family: ${fellFont};
  font-size: 0.8em;
  box-shadow: none;

  /*
   * On a phone the table is small: the counters grow, like the seals, to stay readable. The slip grows, not its location:
   * the scale property of the location would apply over the transform that places it, and carry the counter away from its pile.
   */
  @media (pointer: coarse), (max-height: 500px) {
    scale: 1.6;
  }
`

/** The sign stays small, so that the number has room */
export const timesCss = css`
  font-family: ${mulishFont};
  font-weight: 600;
  font-size: 0.7em;
`

/**
 * The figures in Mulish, as everywhere else in the game: the old-style figures of the logbook serif hang below the line
 * and its 11 reads II
 */
export const figuresCss = css`
  font-family: ${mulishFont};
  font-weight: 700;
`

/**
 * The drop shadow of a counter, set on its location: the slip is clipped to its torn edge, which would clip a shadow of its
 * own. A filter on the unclipped parent follows the torn edge.
 */
export const countShadowCss = css`
  filter: drop-shadow(0 0.08em 0.1em rgba(40, 25, 8, 0.55));
`
