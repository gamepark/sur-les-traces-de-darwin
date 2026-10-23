import { BoardDescription, MaterialContext } from '@gamepark/react-game'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import journey from '../images/boards/journey.webp'
import notebookBlue from '../images/boards/notebook-blue.webp'
import notebookGreen from '../images/boards/notebook-green.webp'
import notebookPurple from '../images/boards/notebook-purple.webp'
import notebookRed from '../images/boards/notebook-red.webp'
import notebookYellow from '../images/boards/notebook-yellow.webp'

/** Both boards are printed at 50 px per cm: 1 em = 1 cm */
export const BOARD_WIDTH = 33.32
export const BOARD_HEIGHT = 23.32

export class JourneyBoardDescription extends BoardDescription {
  width = BOARD_WIDTH
  height = BOARD_HEIGHT
  image = journey
  staticItem = { location: { type: LocationType.JourneyBoard } }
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

  getStaticItems(context: MaterialContext) {
    return context.rules.players.map((player) => ({ id: player, location: { type: LocationType.Notebook, player } }))
  }
}

export const journeyBoardDescription = new JourneyBoardDescription()
export const notebookDescription = new NotebookDescription()
