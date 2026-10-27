import { css } from '@emotion/react'
import { fellFont, inkSoft } from '../theme/logbook'

/**
 * The journal as the voyage of the Beagle (validated mockup « Frise du voyage »): a dashed sea route runs down the left
 * column of every entry; each turn is a stop pinned with the avatar of the naturalist, the Beagle sails between two
 * stops. Sizes in em of the entry (see historyEntryCss).
 */
export const ROUTE = 2.6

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

/** An action of the turn, with the picture of the piece it is about */
export const actionCss = css`
  > div {
    display: flex;
    align-items: center;
    gap: 0.45em;
    padding: 0.15em 0;
  }
`

/** What the action brings, smaller, in the soft ink */
export const gainsCss = css`
  > div {
    display: flex;
    flex-wrap: wrap;
    gap: 0.1em 0.8em;
    padding: 0.1em 0 0.15em;
    font-size: 0.9em;
    color: ${inkSoft};
  }
`

export const gainCss = css`
  display: inline-flex;
  align-items: center;
  gap: 0.25em;
`

/** The Beagle sails: the ship sits on the route, the distance beside it, in the blue of the sea */
export const seaCss = css`
  > div {
    display: flex;
    align-items: center;
    margin-left: -${ROUTE}em;
    padding: 0.3em 0;
    font-family: ${fellFont};
    font-style: italic;
    font-size: 0.85em;
    color: ${sea};
  }
`

export const shipCss = css`
  && {
    position: relative;
    z-index: 1;
    flex: none;
    width: 2.2em;
    margin: 0 ${(ROUTE / 0.85 - 2.2) / 2 + 0.3}em 0 ${(ROUTE / 0.85 - 2.2) / 2}em;
    filter: drop-shadow(0 0.05em 0.05em rgba(0, 0, 0, 0.3));
  }
`

/* The framework shrinks the images of the journal: && passes it */
export const thumbCss = css`
  && {
    flex: none;
    width: 1.9em;
    height: 1.9em;
    border-radius: 0.15em;
    box-shadow: 0 0.04em 0.12em rgba(0, 0, 0, 0.35);
  }
`

export const tokenCss = css`
  && {
    flex: none;
    height: 1.15em;
    width: auto;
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
    height: 1.3em;
    width: auto;
  }
`
