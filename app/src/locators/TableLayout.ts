import { MaterialContext } from '@gamepark/react-game'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'

/** Every position of the table, in em (1 em = 1 cm of the real game) */
export const journeyBoardCenter = { x: -17.2, y: 0 }
export const myNotebookCenter = { x: 20, y: 0 }
export const tileDeckCoordinates = { x: -37.2, y: 0 }

/** Measured on the Journey board image, from its center */
export const journeyColumns = [-4.34, 0.63, 5.6]
export const journeyRows = [-3.5, 1.51, 6.49]
export const theoryDeckOnBoard = { x: 13.16, y: -9.04 }
export const theoryDisplayOnBoard = [-1.06, 2.93, 6.92].map((y) => ({ x: 13.16, y }))
export const guideSupplyOnBoard = { x: -11.87, y: -7.23 }
export const publicationSupplyOnBoard = { x: -12.6, y: 0.76 }
export const compassSupplyOnBoard = { x: -12.78, y: 7.29 }

export const onJourneyBoard = ({ x, y }: { x: number; y: number }) => ({ x: journeyBoardCenter.x + x, y: journeyBoardCenter.y + y })

/** The Beagle sails clockwise on the arrows printed around the grid: above, right, below then left of it */
/** Above the tiles (z), clear of the grid */
export const getBeagleSpaceCoordinates = (space: number) => {
  const k = space % 3
  switch (Math.floor(space / 3)) {
    case 0:
      return { ...onJourneyBoard({ x: journeyColumns[k], y: -7.25 }), z: 0.5 }
    case 1:
      return { ...onJourneyBoard({ x: 9.55, y: journeyRows[k] }), z: 0.5 }
    case 2:
      return { ...onJourneyBoard({ x: journeyColumns[2 - k], y: 10.24 }), z: 0.5 }
    default:
      return { ...onJourneyBoard({ x: -8.29, y: journeyRows[2 - k] }), z: 0.5 }
  }
}

/** From a Beagle space, the side away from the grid */
export const getBeagleOutside = (space: number) => [{ x: 0, y: -1 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }][Math.floor(space / 3)]

/** The opponents' notebooks, at half size: the first two under the Journey board, the next two under my notebook */
export const OPPONENT_SCALE = 0.5
const opponentsRow = 18.1
const opponentSlots = [-27, -8, 11, 29.5]

export const tableBounds = { xMin: -40.5, xMax: 40.5, yMin: -12.5, yMax: 24.6 }

/** My notebook, or the first player's for a spectator */
export const getMainPlayer = (context: MaterialContext): PlayerColor => (context.player as PlayerColor | undefined) ?? context.rules.players[0]

export const getNotebookPlacement = (player: PlayerColor, context: MaterialContext) => {
  const players = context.rules.players
  const main = getMainPlayer(context)
  if (player === main) return { ...myNotebookCenter, scale: 1 }
  const index = (players.indexOf(player) - players.indexOf(main) + players.length) % players.length - 1
  const x = players.length === 2 ? journeyBoardCenter.x : opponentSlots[index]
  return { x, y: opponentsRow, scale: OPPONENT_SCALE }
}
