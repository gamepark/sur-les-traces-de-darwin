import { css } from '@emotion/react'
import { GameTheme } from '@gamepark/react-game'
import sketchBackground from '../images/sketch-background.jpg'
import { chatBarCss, historyEntryCss, mainButtonCss, menuEntryCss, menuPanelCss, popButtonCss, tabCss, tabSelectedCss } from './menus'
import { BackRibbon } from './BackRibbon'
import { SealPagination } from './SealPagination'
import { fellFont, ink, inkSoft, parchment, parchmentDeep, parchmentSheetCss, wax, waxButtonCss, waxDeep, waxLight } from './logbook'

/**
 * The game theme of the framework, as the logbook of the voyage (validated mockup « Journal de bord »): the header is the
 * parchment scroll of the Journey board, the windows are sheets of plain aged parchment, the actions are red wax.
 * The table itself is the naturalist's desk: the sketch paper printed inside the box (Darwin's animals in pencil).
 */
export const theme: Partial<GameTheme> = {
  root: {
    fontFamily: 'Mulish',
    background: { image: sketchBackground, overlay: 'rgba(40, 28, 12, 0.35)' }
  },
  palette: {
    primary: wax,
    primaryHover: waxLight,
    primaryActive: waxDeep,
    primaryLight: parchment,
    primaryLighter: parchmentDeep,
    surface: parchment,
    onSurface: ink,
    onSurfaceFocus: parchmentDeep,
    onSurfaceActive: '#d6bd85',
    danger: waxDeep,
    dangerHover: '#f3d2c4',
    dangerActive: '#e9b9a6',
    disabled: inkSoft
  },
  buttons: waxButtonCss,
  /* Where a dragged piece can land: a leaf green, the colour players expect for « yes, here » */
  dropArea: { backgroundColor: 'rgba(76, 145, 60, 0.45)' },
  header: {
    bar: css`
      background: linear-gradient(180deg, #f6e9c9, ${parchmentDeep});
      color: ${ink};
      font-family: ${fellFont};
      border-bottom: 0.3em solid ${wax};
      box-shadow: 0 0.4em 1em rgba(60, 38, 10, 0.45);

      h1 {
        font-weight: 400;
      }
    `,
    buttons: css`
      font-size: 0.85em;
      margin: 0 0.25em;
      vertical-align: middle;
    `
  },
  dialog: {
    backgroundColor: parchment,
    color: ink,
    container: css`
      ${parchmentSheetCss};
      border-radius: 0.3em;

      h2 {
        font-family: ${fellFont};
        font-weight: 400;
        color: ${wax};
      }
    `,
    closeIcon: css`
      color: ${wax};
    `,
    navigation: SealPagination,
    backButton: BackRibbon,
    buttons: waxButtonCss,
    dangerButtons: css`
      background: radial-gradient(circle at 40% 30%, ${wax}, ${waxDeep} 70%, #3d0608);
    `,
    title: css`
      margin: 0 0 0.6em;
      font-family: ${fellFont};
      font-weight: 400;
      font-size: 1.6em;
      color: ${wax};
      text-align: center;
    `,
    text: css`
      font-family: ${fellFont};
      font-size: 1.05em;
      line-height: 1.45;
      color: ${ink};
      text-align: center;
    `,
    fields: css`
      display: block;
      width: 100%;
      margin: 0 0 0.9em;
      padding: 0.5em 0.8em;
      border: 0.1em solid ${inkSoft};
      border-radius: 0.3em;
      background: #fffaf0;
      color: ${ink};
      font-family: 'Mulish', sans-serif;
    `,
    message: css`
      width: min(30em, 92dvw);
      padding: 1.6em 2em;
      text-align: center;

      /*
       * The window to report a bug (the one with a text field): the framework builds its buttons over the look of the Menu
       * entries, which these cancel (the dotted leader, the full width, the text on the left) to keep wax buttons with
       * their text centred on one line.
       */
      &:has(textarea) button {
        justify-content: center;
        width: auto;
        padding: 0.45em 1.4em;
        font-size: 1em;
        text-align: center;
        white-space: nowrap;

        &::after {
          display: none;
        }
      }
    `
  },
  /* The window of the Correspondances expansion shows its new pieces: wider than the help windows */
  extensionDialog: {
    container: css`
      width: min(92dvw, 105em);
    `
  },
  menu: {
    panel: menuPanelCss,
    button: menuEntryCss,
    mainButton: mainButtonCss,
    popButton: popButtonCss
  },
  journal: {
    tab: tabCss,
    tabSelected: tabSelectedCss,
    historyEntry: historyEntryCss,
    chatBar: chatBarCss
  },
  result: {
    border: '#a3161a55',
    icon: wax,
    header: css`
      font-family: ${fellFont};
      color: ${wax};
    `,
    /* The links of the end (back to Game Park, play again, ranking, rematch) take the menu entry look: they become wax buttons again, side by side */
    content: css`
      button {
        ${waxButtonCss};
        display: inline-flex;
        align-items: center;
        gap: 0.5em;
        width: auto;
        padding: 0.45em 1.4em;
        border-radius: 1.4em;
        font-family: 'Mulish', sans-serif;
        font-weight: 800;
        font-size: 1em;
        color: #f8eedb;

        &::after {
          display: none;
        }

        > svg {
          order: 0;
          color: inherit;
          fill: currentColor;
        }
      }
    `,
    buttons: css`
      justify-content: center;
      gap: 0.8em;
      margin-bottom: 0.6em;
    `,
    /* Every cell centres its content on the height of its line, so that the figures line up with the names of the lines */
    table: css`
      font-family: ${fellFont};
      color: ${ink};

      > div {
        display: flex;
        flex-direction: column;
        justify-content: center;
      }

      /* The ribbon of a medal rises above the avatar: the line of the naturalists gives it room, rather than cutting it */
      > div:has(> div > svg) {
        padding-top: 1em;
      }
    `
  }
}

