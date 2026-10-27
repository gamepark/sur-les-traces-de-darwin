import { css } from '@emotion/react'
import { fellFont, wax } from '../theme/logbook'
import { slipCss } from './sealStyles'

/** The slip of paper of the counters laid across a pile (Publications, Theory draw piles), like the one of the tile draw pile */
export const countLabelCss = css`
  ${slipCss};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.05em;
  padding: 0 0.35em 0 0.15em;
  line-height: 1;
  width: 100%;
  height: 100%;
  color: ${wax};
  font-family: ${fellFont};
  font-size: 0.85em;
  box-shadow: none;
`

/** The sign stays small, so that the number has room */
export const timesCss = css`
  font-size: 0.65em;
`

/**
 * The old-style figures of the logbook serif are not on one line: 3, 4, 5, 7 and 9 hang below it, the others sit on it.
 * The hanging ones are lifted to look centred in the slip, like the others.
 */
export const figureCss = (count: number) => ([3, 4, 5, 7, 9].includes(count) ? hangingCss : undefined)

const hangingCss = css`
  display: inline-block;
  translate: 0 -0.12em;
`

/**
 * The drop shadow of a counter, set on its location: the slip is clipped to its torn edge, which would clip a shadow of its
 * own. A filter on the unclipped parent follows the torn edge.
 */
export const countShadowCss = css`
  filter: drop-shadow(0 0.08em 0.1em rgba(40, 25, 8, 0.55));

  /* On a phone the table is small: the counters grow, like the seals, to stay readable */
  @media (pointer: coarse), (max-height: 500px) {
    scale: 1.6;
  }
`
