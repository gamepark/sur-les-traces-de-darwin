import { css } from '@emotion/react'
import { GameTheme } from '@gamepark/react-game'
import journey from '../images/boards/journey.jpg'
import sketchBackground from '../images/sketch-background.jpg'
import { chatBarCss, historyEntryCss, mainButtonCss, menuEntryCss, menuPanelCss, popButtonCss, tabCss, tabSelectedCss } from './menus'
import { fellFont, ink, inkSoft, parchment, parchmentDeep, parchmentSheet, wax, waxButtonCss, waxDeep, waxLight } from './logbook'

/**
 * The game theme of the framework, as the logbook of the voyage (validated mockup « Journal de bord »): the header is the
 * parchment scroll of the Journey board, the windows are sheets laid on the map of the voyage, the actions are red wax.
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
  dropArea: { backgroundColor: 'rgba(163, 22, 26, 0.3)' },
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
      ${parchmentSheet(journey)};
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
    table: css`
      font-family: ${fellFont};
      color: ${ink};
    `
  }
}

