import { css } from '@emotion/react'
import { BoardDescription, MaterialContext } from '@gamepark/react-game'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import journey from '../images/boards/journey.jpg'
import notebookBlue from '../images/boards/notebook-blue.jpg'
import notebookGreen from '../images/boards/notebook-green.jpg'
import notebookPurple from '../images/boards/notebook-purple.jpg'
import notebookRed from '../images/boards/notebook-red.jpg'
import notebookYellow from '../images/boards/notebook-yellow.jpg'

/** Both boards are printed at 50 px per cm: 1 em = 1 cm */
export const BOARD_WIDTH = 33.32
export const BOARD_HEIGHT = 23.32

export class JourneyBoardDescription extends BoardDescription {
  width = BOARD_WIDTH
  height = BOARD_HEIGHT
  image = journey
  staticItem = { location: { type: LocationType.JourneyBoard } }

  getFrontExtraCss() {
    return onDeskCss
  }
}

export class NotebookDescription extends BoardDescription<PlayerColor> {
  width = BOARD_WIDTH
  height = BOARD_HEIGHT
  images = {
    [PlayerColor.Blue]: notebookBlue,
    [PlayerColor.Green]: notebookGreen,
    [PlayerColor.Yellow]: notebookYellow,
    [PlayerColor.Red]: notebookRed,
    [PlayerColor.Purple]: notebookPurple
  }

  getFrontExtraCss() {
    return onDeskCss
  }

  getStaticItems(context: MaterialContext) {
    return context.rules.players.map((player) => ({ id: player, location: { type: LocationType.Notebook, player } }))
  }
}

/** The boards lie on the sketch paper of the desk: a soft warm shadow, rather than the thin black outline of the framework */
const onDeskCss = css`
  box-shadow:
    0 0.3em 1em rgba(60, 38, 10, 0.4),
    0 0.05em 0.2em rgba(60, 38, 10, 0.45);
`

export const journeyBoardDescription = new JourneyBoardDescription()
export const notebookDescription = new NotebookDescription()
