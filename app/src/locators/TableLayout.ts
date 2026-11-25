import { MaterialContext } from '@gamepark/react-game'
import { XYCoordinates } from '@gamepark/rules-api'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { isCorrespondences } from '../expansion'

/**
 * The naturalist's desk: the Journey board and my notebook laid a little askew on the sketch paper, the opponents'
 * notebooks in a cascade along the bottom, like journals left on a desk. Every position is in em (1 em = 1 cm of the
 * real game), from the top left corner of the desk.
 */
export const BOARD_WIDTH = 33.32
export const BOARD_HEIGHT = 23.32
const TILE = 4.47
/** The band glued on the top edge of every notebook: avatar, name, timer, tokens of its naturalist */
export const BAND_HEIGHT = 1.6

export const JOURNEY_ROTATION = -1.5
export const journeyBoardCenter = { x: BOARD_WIDTH / 2, y: 3 + BOARD_HEIGHT / 2 }

const myNotebook = { x: BOARD_WIDTH + 0.5 + BOARD_WIDTH / 2, y: BAND_HEIGHT + 0.6 + BOARD_HEIGHT / 2, scale: 1, rotation: 1.2 }

/** The opponents: a row from x 3 to 66, their notebooks overlapping a little at 5 players */
const OPPONENTS_LEFT = 3
const OPPONENTS_RIGHT = 66
const OPPONENTS_TOP = 28.6
const opponentRotations = [-3, 2, -2, 3]
const getOpponentScale = (players: number) => (players >= 5 ? 0.47 : 0.5)

export const tileDeckCoordinates = { x: -2.5 + TILE / 2, y: 28.5 + TILE / 2 }
export const TILE_DECK_ROTATION = -8

/** A point given from the centre of a piece, on the desk once the piece is turned */
export const rotateAround = (center: XYCoordinates, { x, y }: XYCoordinates, degrees: number) => {
  const r = (degrees * Math.PI) / 180
  return { x: center.x + x * Math.cos(r) - y * Math.sin(r), y: center.y + x * Math.sin(r) + y * Math.cos(r) }
}

/**
 * Correspondances expansion: the England board is laid against the left edge of the Journey board, askew with it, as one
 * board, as high as it (its print is 240 mm high for 234: reduced by 2.5 %); the bag of Classifications and the Envelopes below it. Positions measured on the board image, from its center.
 */
/** The positions below are measured on the print of the board, from its centre: reduced with it */
const ENGLAND_PRINT_HEIGHT = 23.92
const ENGLAND_SCALE = BOARD_HEIGHT / ENGLAND_PRINT_HEIGHT
export const ENGLAND_WIDTH = 16.92 * ENGLAND_SCALE
export const ENGLAND_HEIGHT = BOARD_HEIGHT
export const ENGLAND_ROTATION = JOURNEY_ROTATION
const ENGLAND_ROOM = ENGLAND_WIDTH - 2.5
export const englandBoardCenter = rotateAround(journeyBoardCenter, { x: -(BOARD_WIDTH + ENGLAND_WIDTH) / 2, y: 0 }, JOURNEY_ROTATION)
export const englandAnimalPiles: Record<number, XYCoordinates> = { 1: { x: -5.38, y: -9.12 }, 2: { x: -5.38, y: -4.28 } }
export const englandCharacterPiles: Record<number, XYCoordinates> = { 1: { x: -5.38, y: 4.34 }, 2: { x: -5.38, y: 9.26 } }
export const darwinSpaces: XYCoordinates[] = [
  { x: 1.26, y: -9.2 },
  { x: 5.34, y: -9.2 },
  { x: 5.34, y: -5.38 },
  { x: 1.26, y: -5.38 }
]
/** The centres of the 8 printed book outlines (322 × 273 px), found on the board image: the books are centred in them */
const advancedRows = [0.5, 3.63, 6.75, 9.89]
export const advancedPublicationSlots: XYCoordinates[] = [...advancedRows.map((y) => ({ x: 1.2, y })), ...advancedRows.map((y) => ({ x: 6.1, y }))]
/** The Envelopes under the tile draw pile, the bag on their left, centred on the pile and the Envelopes together */
export const classificationBagCoordinates = { x: englandBoardCenter.x - 1, y: 33.4 }
export const envelopeSupplyCoordinates = { x: -0.3, y: 36.8 }

/** With the Correspondances expansion, the two boards lie higher on the desk: the bag and the Envelopes take the room below */
const BOARDS_LIFT = 2

/** A point of the boards, on the desk: lifted with them when the expansion is played */
export const onBoards = ({ x, y }: XYCoordinates, context: MaterialContext) => ({ x, y: y - (isCorrespondences(context.rules) ? BOARDS_LIFT : 0) })

/** On the England board, turned with it, and above its thickness */
export const onEnglandBoard = ({ x, y }: XYCoordinates, context: MaterialContext) => ({
  ...onBoards(rotateAround(englandBoardCenter, { x: x * ENGLAND_SCALE, y: y * ENGLAND_SCALE }, ENGLAND_ROTATION), context),
  z: 0.1
})

/**
 * Without the expansion, the desk is a little narrower than 16:9: the room left on its left keeps the tile draw pile clear
 * of the edge of the screen when a step of the tutorial zooms on it, without making anything smaller on a 16:9 screen
 */
const DECK_ROOM = 2.5

export const getTableBounds = (players: number, expansion = false) => ({
  xMin: -3.5 - (expansion ? ENGLAND_ROOM : DECK_ROOM),
  xMax: 2 * BOARD_WIDTH + 2.5,
  yMin: -0.5,
  yMax: OPPONENTS_TOP + 0.9 + BOARD_HEIGHT * getOpponentScale(players) + 0.8
})

/** Measured on the Journey board image, from its center */
export const journeyColumns = [-4.34, 0.63, 5.6]
export const journeyRows = [-3.5, 1.51, 6.49]
/**
 * The Theory spaces of the scroll, measured on the board: the left of the banner on the left of the dashes (1341 px),
 * its beige band on the beige band of the red tab printed at the right edge (from 532, 732 and 935 px). The draw pile,
 * all red, on the top of its space (57 px).
 */
export const theoryDeckOnBoard: Record<number, XYCoordinates> = { 1: { x: 13.04, y: -9.02 }, 2: { x: 13.04, y: -5.4 } }
export const theoryDisplayOnBoard = [-1.02, 2.98, 7.04].map((y) => ({ x: 13.04, y }))
export const guideSupplyOnBoard = { x: -11.87, y: -7.23 }
export const publicationSupplyOnBoard = { x: -12.6, y: 0.76 }
export const compassSupplyOnBoard = { x: -12.78, y: 7.29 }

/** On the Journey board, turned with it, and above its thickness so that the board does not catch the pointer */
export const onJourneyBoard = (offset: XYCoordinates, context: MaterialContext) => ({
  ...onBoards(rotateAround(journeyBoardCenter, offset, JOURNEY_ROTATION), context),
  z: 0.1
})

/** The Beagle sails clockwise on the arrows printed around the grid: above, right, below then left of it */
/** Above the tiles (z), clear of the grid */
/**
 * The height the Beagle rests and sails at (em): above the draw piles of Theories it lies beside on the right column, and
 * above their counters (z 2). Seen from above, the height does not show.
 */
export const BEAGLE_HEIGHT = 2.5

export const getBeagleSpaceCoordinates = (space: number, context: MaterialContext) => {
  const k = space % 3
  switch (Math.floor(space / 3)) {
    case 0:
      return { ...onJourneyBoard({ x: journeyColumns[k], y: -7.25 }, context), z: BEAGLE_HEIGHT }
    case 1:
      return { ...onJourneyBoard({ x: 9.55, y: journeyRows[k] }, context), z: BEAGLE_HEIGHT }
    case 2:
      return { ...onJourneyBoard({ x: journeyColumns[2 - k], y: 10.24 }, context), z: BEAGLE_HEIGHT }
    default:
      return { ...onJourneyBoard({ x: -8.29, y: journeyRows[2 - k] }, context), z: BEAGLE_HEIGHT }
  }
}

/** The corner of the board the Beagle rounds when it sails from a side (0 above, 1 right, 2 below, 3 left) to the next one */
export const getBeagleCorner = (side: number, context: MaterialContext) => {
  const [x, y] = [[9.55, -7.25], [9.55, 10.24], [-8.29, 10.24], [-8.29, -7.25]][side % 4]
  return { ...onJourneyBoard({ x, y }, context), z: BEAGLE_HEIGHT }
}

/** From a Beagle space, the side away from the grid */
export const getBeagleOutside = (space: number) => [{ x: 0, y: -1 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }][Math.floor(space / 3)]

/** CSS position of a widget laid on the table at these table coordinates */
export const tablePosition = ({ x, y }: XYCoordinates, players: number, expansion = false) => {
  const { xMin, yMin } = getTableBounds(players, expansion)
  return { left: `${x - xMin}em`, top: `${y - yMin}em` }
}

/** Me, or the first player for a spectator */
export const getMe = (context: MaterialContext): PlayerColor => (context.player as PlayerColor | undefined) ?? context.rules.players[0]

/**
 * The naturalist whose notebook is shown large: the one chosen by clicking a band (a transient changeView, seen by no
 * one else), me by default
 */
export const getMainPlayer = (context: MaterialContext): PlayerColor => {
  const view = context.rules.game.view as PlayerColor | undefined
  return view !== undefined && context.rules.players.includes(view) ? view : getMe(context)
}

/**
 * Centre, scale and rotation of a notebook: the viewed one at full size, the others in a row in the seating order from
 * me, so that a notebook keeps its place in the row when another one is viewed
 */
export const getNotebookPlacement = (player: PlayerColor, context: MaterialContext) =>
  getNotebookPlacementIn(context.rules.players, getMe(context), getMainPlayer(context), player)

export const getNotebookPlacementIn = (players: PlayerColor[], me: PlayerColor, main: PlayerColor, player: PlayerColor) => {
  if (player === main) return myNotebook
  const fromMe = players.map((_, i) => players[(players.indexOf(me) + i) % players.length])
  const index = fromMe.filter((other) => other !== main).indexOf(player)
  const opponents = players.length - 1
  const scale = getOpponentScale(players.length)
  const width = BOARD_WIDTH * scale
  const room = OPPONENTS_RIGHT - OPPONENTS_LEFT
  const step = opponents > 1 ? Math.min(width + 1.5, (room - width) / (opponents - 1)) : 0
  const left = OPPONENTS_LEFT + (room - width - step * (opponents - 1)) / 2 + index * step
  const top = OPPONENTS_TOP + (index % 2) * 0.9
  return { x: left + width / 2, y: top + (BOARD_HEIGHT * scale) / 2, scale, rotation: opponentRotations[index] }
}

/**
 * Tiles and Theories grow on hover to be read; the opponents' ones, drawn smaller, grow as much more. The boards and the
 * notebooks lie askew: a piece is set straight as it grows (the rotation it takes from its board, undone).
 */
export const zoomOnHover = (scale = 2, rotation = 0) => ['translateZ(20em)', `rotateZ(${-rotation}deg)`, `scale(${scale})`]
