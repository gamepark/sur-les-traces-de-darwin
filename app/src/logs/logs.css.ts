import { css } from '@emotion/react'
import { ink, inkSoft, wax } from '../theme/logbook'

/**
 * The journal as the voyage of the Beagle (validated mockup « Frise du voyage »): a dashed sea route runs down the left
 * column of every entry; each turn is a stop pinned with the avatar of the naturalist, the Beagle sails between two
 * stops. Sizes in em of the entry (see historyEntryCss).
 */
export const ROUTE = 2.6

/** What the naturalist did is told in a plain, legible typeface: the journal is read to know the turn at a glance */
const plainFont = "'Mulish', sans-serif"

/** The pictures of the actions are this wide (actionIconCss), then the text of the action: in em of the action */
const ACTION_ICON = 2.6
const ACTION_GAP = 0.45
const ACTION_SIZE = 1.05

const sea = '#2f6c8f'

export const routeCss = css`
  position: relative;
  padding-left: ${ROUTE}em;

  &::before {
    content: '';
    position: absolute;
    left: ${ROUTE / 2}em;
    top: 0;
    bottom: 0;
    border-left: 0.08em dashed ${sea}8c;
  }
`

/** A stop: the avatar on the route, ringed with the leather of the notebook, then the name */
export const stopCss = css`
  padding-top: 0.5em;

  > div {
    display: flex;
    align-items: center;
    margin-left: -${ROUTE}em;
  }
`

export const pinCss = (color: string) => css`
  position: relative;
  z-index: 1;
  flex: none;
  width: 1.7em;
  height: 1.7em;
  margin: 0 ${(ROUTE - 1.7) / 2 + 0.35}em 0 ${(ROUTE - 1.7) / 2}em;
  border-radius: 50%;
  box-shadow:
    0 0 0 0.13em ${color},
    0 0.08em 0.2em rgba(0, 0, 0, 0.4);
`

export const nameCss = css`
  font-size: 1.15em;
`

/** An action of the turn, with the picture of the piece it is about: its verb in bold, the piece in red */
export const actionCss = css`
  > div {
    display: flex;
    align-items: center;
    gap: ${ACTION_GAP}em;
    padding: 0.15em 0;
    font-family: ${plainFont};
    font-size: ${ACTION_SIZE}em;
  }

  b {
    font-weight: 700;
  }
`

/** What the action costs, after it, in the red of the wax, then the piece paid */
export const costCss = css`
  margin-left: 0.3em;
  color: ${wax};
  font-weight: 700;
`

export const costIconCss = css`
  && {
    height: 1em;
    width: auto;
    vertical-align: -0.12em;
    border-radius: 0.08em;
  }
`

/** What the action brings: one gain a line under it, joined to it by a thin stroke */
export const gainsCss = css`
  > div {
    display: flex;
    flex-direction: column;
    padding: 0.3em 0 0.4em;
    font-family: ${plainFont};
  }
`

/** A gain starts where the text of its action starts; the stroke comes from under the picture of the action */
export const gainCss = css`
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.4em;
  padding: 0.05em 0 0.05em ${(ACTION_ICON + ACTION_GAP) * ACTION_SIZE}em;

  &::before {
    content: '';
    position: absolute;
    left: ${(ACTION_ICON / 2) * ACTION_SIZE}em;
    top: -0.45em;
    width: ${(ACTION_ICON / 2 + ACTION_GAP) * ACTION_SIZE - 0.25}em;
    height: 1.1em;
    border-left: 0.1em solid ${inkSoft}66;
    border-bottom: 0.1em solid ${inkSoft}66;
    border-bottom-left-radius: 0.3em;
  }

  /* The first stroke goes up to the picture of the action, over the space under it */
  &:first-of-type::before {
    top: -0.75em;
    height: 1.4em;
  }
`

/** The pictures of the gains in a column of their own, so that the names line up */
export const gainIconCss = css`
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 1.7em;
  height: 1.45em;

  && img {
    width: auto;
    height: auto;
    max-width: 100%;
    max-height: 100%;
    border-radius: 0.1em;
  }
`

/** The oval portrait of a Guide, the round Classification token */
export const roundIconCss = css`
  && img {
    border-radius: 50%;
  }
`

/** How many, in a column of its own: the pieces and their names line up */
export const gainCountCss = css`
  flex: none;
  min-width: 1.4em;
  color: ${ink};
  font-weight: 700;
  font-variant-numeric: tabular-nums;
`

export const gainVpCss = css`
  margin-left: 0.15em;
  color: ${wax};
  font-weight: 700;
`

const SEA = 0.95

/** The Beagle sails: the ship sits on the route, the distance beside it, in the blue of the sea */
export const seaCss = css`
  > div {
    display: flex;
    align-items: center;
    margin-left: -${ROUTE}em;
    padding: 0.3em 0;
    font-family: ${plainFont};
    font-weight: 700;
    font-size: ${SEA}em;
    color: ${sea};
  }
`

export const shipCss = css`
  && {
    position: relative;
    z-index: 1;
    flex: none;
    width: 2.2em;
    margin: 0 ${(ROUTE / SEA - 2.2) / 2 + 0.3}em 0 ${(ROUTE / SEA - 2.2) / 2}em;
    filter: drop-shadow(0 0.05em 0.05em rgba(0, 0, 0, 0.3));
  }
`

/* The framework shrinks the images of the journal: && passes it */
export const thumbCss = css`
  && {
    flex: none;
    width: 2em;
    height: 2em;
    border-radius: 0.15em;
    box-shadow: 0 0.04em 0.12em rgba(0, 0, 0, 0.35);
  }
`

/** As wide as a Theory banner, the widest of the pictures of the actions */
export const actionIconCss = css`
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: ${ACTION_ICON}em;
`

/** The Guide spent, as tall as a line of text */
export const guideThumbCss = css`
  && {
    flex: none;
    height: 1.5em;
  }
`

/** The oval portrait of a Guide: its own proportions, the ellipse drawn by the CSS */
export const roundCss = css`
  && {
    width: auto;
    border-radius: 50%;
  }
`

export const theoryThumbCss = css`
  && {
    flex: none;
    height: 1.4em;
    width: auto;
  }
`
