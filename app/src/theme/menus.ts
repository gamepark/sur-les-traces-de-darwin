import { css } from '@emotion/react'
import { fellFont, ink, inkSoft, parchment, parchmentDeep, parchmentLight, wax, waxDeep } from './logbook'

/**
 * The floating buttons of the framework (the menu on the right, the journal on the left): discs of parchment edged with
 * red wax, their icon in wax
 */
export const mainButtonCss = css`
  background: radial-gradient(circle at 40% 35%, #fbf1d8, ${parchmentDeep});
  color: ${wax};
  box-shadow:
    0 0 0 0.12em ${wax},
    0 0.15em 0.4em rgba(0, 0, 0, 0.5);

  &:focus,
  &:hover {
    background: radial-gradient(circle at 40% 35%, #fff7e2, #ead6a6);
    color: ${waxDeep};
  }

  &:active {
    background: ${parchmentDeep};
  }

  svg {
    color: ${wax};
    fill: ${wax};
  }
`

/** The buttons that pop out beside the menu (undo, full screen, result): the same, a little smaller */
export const popButtonCss = css`
  ${mainButtonCss};
  box-shadow:
    0 0 0 0.09em ${wax},
    0 0.12em 0.3em rgba(0, 0, 0, 0.45);
`

/** The side panels (menu, journal): a sheet of the logbook */
const sheetCss = css`
  background: linear-gradient(180deg, ${parchmentLight}, ${parchment});
  color: ${ink};
  border: none;
  box-shadow:
    0 0.4em 1.4em rgba(0, 0, 0, 0.5),
    inset 0 0 2em rgba(120, 80, 40, 0.22);
`

/** The menu: a table of contents of the logbook, its title in red ink */
export const menuPanelCss = css`
  ${sheetCss};

  > h2 {
    font-family: ${fellFont};
    font-weight: 400;
    color: ${wax};
  }
`

/** An entry of the menu: a line of the table of contents, a dotted leader, the icon where the page number would be */
export const menuEntryCss = css`
  display: flex;
  align-items: baseline;
  gap: 0.4em;
  width: 100%;
  margin: 0;
  padding: 0.38em 0;
  border: 0;
  border-radius: 0;
  background: none;
  box-shadow: none;
  color: ${ink};
  font-family: ${fellFont};
  font-weight: 400;
  font-size: 1.1em;
  text-align: left;
  text-shadow: none;
  cursor: pointer;

  &::after {
    content: '';
    order: 2;
    flex: 1;
    border-bottom: 0.1em dotted ${inkSoft}88;
    transform: translateY(-0.25em);
  }

  > svg {
    order: 3;
    flex: none;
    width: 1.3em;
    margin: 0;
    color: ${wax};
    fill: ${wax};
  }

  &:focus,
  &:hover {
    background: none;
    color: ${wax};
  }

  &:disabled {
    background: none;
    color: ${ink};
    opacity: 0.45;
  }
`

/** The tabs of the journal (chat, history): ribbons, red wax for the open one, faded parchment for the other */
export const tabCss = css`
  border: 0;
  border-radius: 0.2em 0.2em 0 0;
  background: ${parchmentDeep};
  color: ${inkSoft};
  font-family: ${fellFont};
  font-weight: 400;
  box-shadow: none;
  text-shadow: none;
  cursor: pointer;
`

export const tabSelectedCss = css`
  background: ${wax};
  color: #f8eedb;
`

/** One event of the journal: a line of the logbook, on a lighter slip of parchment */
/** The entries of the journal are written straight on the page, one under the other, along the route of the Beagle (see logs.css) */
export const historyEntryCss = css`
  color: ${ink};
  margin: 0 0.7em 0 0.4em;
  width: auto;
  min-height: 0;
  padding: 0 0.4em 0 0;
  border-radius: 0;
  background: none;
  box-shadow: none;
  font-family: ${fellFont};
  font-size: 1.5em;
  line-height: 1.35;
`

/** Where a message is typed: a box of the logbook edged in ink */
export const chatBarCss = css`
  margin: 0.6em 1em 0.8em;
  width: auto;
  padding: 0.35em 0.5em 0.35em 0.9em;
  border: 0.1em solid ${inkSoft};
  border-radius: 0.4em;
  background: #fffaf0;

  > input {
    background: none;
    color: ${ink};
    font-family: 'Mulish', sans-serif;
  }

  > button {
    color: ${wax};
  }
`
