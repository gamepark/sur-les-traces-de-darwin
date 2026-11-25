import { css } from '@emotion/react'

/**
 * The logbook of the voyage (validated mockup, direction « Journal de bord »): the parchment of the scroll of the Journey
 * board, brown ink, the red wax of the seals and of the Theory banners, a period typeface.
 */
export const parchment = '#f4e6c4'
export const parchmentDeep = '#e2cc98'
export const parchmentLight = '#faf0d7'
export const ink = '#3a2a1c'
export const inkSoft = '#6d5843'
export const wax = '#a3161a'
export const waxLight = '#d94a3a'
export const waxDeep = '#6d0d10'
export const fellFont = "'IM Fell English', Georgia, serif"
/** The type of the figures and of the bands, as in the rest of Game Park */
export const mulishFont = "'Mulish', sans-serif"
/** A period serif with figures on the line, for the points of the end of the game */
export const didoneFont = "'Playfair Display', Georgia, serif"

/** A pressed lump of red wax: the buttons of the header and of the windows, the actions of the table */
export const waxButtonCss = css`
  border: none;
  border-radius: 1em;
  padding: 0.25em 1em;
  background: radial-gradient(circle at 40% 30%, ${waxLight}, ${wax} 60%, ${waxDeep});
  color: #f8eedb;
  font-family: 'Mulish', sans-serif;
  font-weight: 800;
  box-shadow:
    inset 0 0.06em 0 rgba(255, 220, 190, 0.35),
    0 0.08em 0.2em rgba(0, 0, 0, 0.45);
  cursor: pointer;
  text-shadow: 0 -0.04em 0 rgba(0, 0, 0, 0.4);

  &:focus,
  &:hover {
    background: radial-gradient(circle at 40% 30%, #e8604e, #b81c20 60%, #7a1013);
    color: #fff;
  }

  &:active {
    background: radial-gradient(circle at 40% 30%, ${wax}, ${waxDeep});
  }

  &:focus-visible {
    outline: 0.1em dashed ${wax};
    outline-offset: 0.15em;
  }

  &:disabled {
    background: ${parchmentDeep};
    color: ${inkSoft};
    box-shadow: none;
    text-shadow: none;
    cursor: default;
    opacity: 0.8;
  }
`

/** The parchment of a window: plain, its edges aged like an old sheet (validated mockup, background 2) */
export const parchmentSheetCss = css`
  background: radial-gradient(ellipse at center, #fbf2dc 55%, #ecd9ae 100%);
  color: ${ink};
  box-shadow:
    0 0.6em 1.8em rgba(0, 0, 0, 0.55),
    inset 0 0 0 0.06em rgba(120, 80, 40, 0.4),
    inset 0 0 1.8em rgba(140, 95, 45, 0.35);
`
