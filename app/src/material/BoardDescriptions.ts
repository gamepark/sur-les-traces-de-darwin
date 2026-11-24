import { css } from '@emotion/react'
import { BoardDescription, ItemContext, MaterialContext } from '@gamepark/react-game'
import { MaterialItem, MaterialMoveBuilder } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import journey from '../images/boards/journey.jpg'
import { getMainPlayer } from '../locators/TableLayout'
import { JourneyBoardHelp } from './help/JourneyBoardHelp'
import { NotebookHelp } from './help/NotebookHelp'
import notebookBlue from '../images/boards/notebook-blue.jpg'
import notebookGreen from '../images/boards/notebook-green.jpg'
import notebookPurple from '../images/boards/notebook-purple.jpg'
import notebookRed from '../images/boards/notebook-red.jpg'
import notebookYellow from '../images/boards/notebook-yellow.jpg'
import frenchJourney from '../images/fr/boards/journey.jpg'
import frenchNotebookBlue from '../images/fr/boards/notebook-blue.jpg'
import frenchNotebookGreen from '../images/fr/boards/notebook-green.jpg'
import frenchNotebookPurple from '../images/fr/boards/notebook-purple.jpg'
import frenchNotebookRed from '../images/fr/boards/notebook-red.jpg'
import frenchNotebookYellow from '../images/fr/boards/notebook-yellow.jpg'
import { byEdition } from './edition'

/** Both boards are printed at 50 px per cm: 1 em = 1 cm */
export const BOARD_WIDTH = 33.32
export const BOARD_HEIGHT = 23.32

export class JourneyBoardDescription extends BoardDescription {
  help = JourneyBoardHelp
  width = BOARD_WIDTH
  height = BOARD_HEIGHT
  image = journey
  staticItem = { location: { type: LocationType.JourneyBoard } }

  /** The board prints the title of the game and of the book: drawn from the edition of the language played */
  getImage() {
    return byEdition(journey, frenchJourney)
  }

  getImages() {
    return [byEdition(journey, frenchJourney)]
  }

  getFrontExtraCss() {
    return onDeskCss
  }
}

export class NotebookDescription extends BoardDescription<PlayerColor> {
  help = NotebookHelp
  width = BOARD_WIDTH
  height = BOARD_HEIGHT
  images = {
    [PlayerColor.Blue]: notebookBlue,
    [PlayerColor.Green]: notebookGreen,
    [PlayerColor.Yellow]: notebookYellow,
    [PlayerColor.Red]: notebookRed,
    [PlayerColor.Purple]: notebookPurple
  }

  /** The notebooks print a few words: drawn from the edition of the language played */
  getImage(player: PlayerColor) {
    return byEdition(this.images, frenchNotebooks)[player]
  }

  getImages() {
    return Object.values(byEdition(this.images, frenchNotebooks))
  }

  getFrontExtraCss() {
    return onDeskCss
  }

  /**
   * Whose turn it is: the notebook of the active naturalist glows, like its band. Not while a popup of the tutorial is
   * open: the glow is drawn outside the notebook, the framework could not darken it with what is out of the focus
   */
  getItemExtraCss(item: MaterialItem, context: ItemContext) {
    const tutorial = context.rules.game.tutorial
    if (tutorial && !tutorial.popupClosed) return undefined
    return item.location.player !== undefined && context.rules.isTurnToPlay(item.location.player) ? activeNotebookCss : undefined
  }

  /**
   * The framework redraws a static item only when the item changes: the notebook shown large is written in each of them
   * (location.y), so that a change of view moves them all
   */
  getStaticItems(context: MaterialContext) {
    const main = context.rules.players.indexOf(getMainPlayer(context))
    return context.rules.players.map((player) => ({ id: player, location: { type: LocationType.Notebook, player, y: main } }))
  }

  /** A click on a small notebook shows it large, like its band; on the notebook shown large, it opens its help */
  displayHelp(item: MaterialItem, context: ItemContext) {
    const player = item.location.player as PlayerColor
    if (player !== getMainPlayer(context)) return MaterialMoveBuilder.changeView(player)
    return super.displayHelp(item, context)
  }
}

/** The boards lie on the sketch paper of the desk: a soft warm shadow, rather than the thin black outline of the framework */
export const onDeskCss = css`
  box-shadow:
    0 0.3em 1em rgba(60, 38, 10, 0.4),
    0 0.05em 0.2em rgba(60, 38, 10, 0.45);
`

const activeNotebookCss = css`
  && > * > *:first-of-type {
    box-shadow:
      0 0 0 0.12em #ffd66b,
      0 0 1.2em 0.4em rgba(255, 200, 70, 0.75),
      0 0.3em 1em rgba(60, 38, 10, 0.4);
  }
`

export const journeyBoardDescription = new JourneyBoardDescription()
export const notebookDescription = new NotebookDescription()

const frenchNotebooks: Record<PlayerColor, string> = {
  [PlayerColor.Blue]: frenchNotebookBlue,
  [PlayerColor.Green]: frenchNotebookGreen,
  [PlayerColor.Yellow]: frenchNotebookYellow,
  [PlayerColor.Red]: frenchNotebookRed,
  [PlayerColor.Purple]: frenchNotebookPurple
}
