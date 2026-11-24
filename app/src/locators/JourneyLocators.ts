import { tintedDragOnlyDropArea } from './dropArea'
import { DeckLocator, ItemContext, Locator, MaterialContext, PileLocator } from '@gamepark/react-game'
import { Location, MaterialItem } from '@gamepark/rules-api'
import { TheoryPile } from '@gamepark/sur-les-traces-de-darwin/rules/DevelopTheoryRule'
import {
  compassSupplyOnBoard,
  getBeagleSpaceCoordinates,
  guideSupplyOnBoard,
  JOURNEY_ROTATION,
  journeyBoardCenter,
  journeyColumns,
  journeyRows,
  onBoards,
  onJourneyBoard,
  publicationSupplyOnBoard,
  theoryDeckOnBoard,
  theoryDisplayOnBoard,
  TILE_DECK_ROTATION,
  tileDeckCoordinates,
  zoomOnHover
} from './TableLayout'

/** The Journey board lies a little askew on the desk: everything on it turns with it */
export class JourneyBoardLocator extends Locator {
  rotateZ = JOURNEY_ROTATION

  getCoordinates(_location: Location, context: MaterialContext) {
    return onBoards(journeyBoardCenter, context)
  }
}

export class TileDeckLocator extends DeckLocator {
  /** The help of a draw pile or of a supply of identical pieces is not browsed from piece to piece */
  navigationSorts = []

  coordinates = tileDeckCoordinates
  rotateZ = TILE_DECK_ROTATION
}

export class JourneySpaceLocator extends Locator {
  rotateZ = JOURNEY_ROTATION

  getCoordinates(location: Location, context: MaterialContext) {
    return onJourneyBoard({ x: journeyColumns[location.x!], y: journeyRows[location.y!] }, context)
  }

  getHoverTransform() {
    return zoomOnHover(2, JOURNEY_ROTATION)
  }
}

export class BeagleSpaceLocator extends Locator {
  locationDescription = tintedDragOnlyDropArea({ width: 3.6, height: 2.6, borderRadius: 1.3 })

  getCoordinates(location: Location, context: MaterialContext) {
    return getBeagleSpaceCoordinates(location.x!, context)
  }

  /**
   * The Beagle sails round the board with its hull on the side of the arrows, towards the grid: a quarter turn more on
   * each side (upside down along the bottom), so that its bow always follows the arrows.
   */
  getRotateZ(location: Location) {
    return Math.floor(location.x! / 3) * 90 + JOURNEY_ROTATION
  }

  /**
   * The Beagle is printed with its bow to the left: turned about (a half turn about the vertical axis), its bow follows
   * the arrows, even when it sails back with a Guide. The framework drops the rotations to lay the buttons, so they are
   * not mirrored.
   */
  placeItem(item: MaterialItem, context: ItemContext) {
    return [...super.placeItem(item, context), 'rotateY(180deg)']
  }
}

/** The two draw piles on their spaces of the scroll (the lower one is the dashed space); no offset between their cards */
export class TheoryDeckLocator extends DeckLocator {
  /** The help of a draw pile or of a supply of identical pieces is not browsed from piece to piece */
  navigationSorts = []

  getCoordinates(location: Location, context: MaterialContext) {
    return onJourneyBoard(theoryDeckOnBoard[(location.id as TheoryPile) ?? TheoryPile.First], context)
  }

  rotateZ = JOURNEY_ROTATION
  gap = { x: 0, y: 0 }
}

export class TheoryDisplayLocator extends Locator {
  rotateZ = JOURNEY_ROTATION

  getCoordinates(location: Location, context: MaterialContext) {
    return onJourneyBoard(theoryDisplayOnBoard[location.x!], context)
  }

  getHoverTransform() {
    return zoomOnHover(2, JOURNEY_ROTATION)
  }
}

export class GuideSupplyLocator extends PileLocator {
  radius = 1.2

  getCoordinates(_location: Location, context: MaterialContext) {
    return onJourneyBoard(guideSupplyOnBoard, context)
  }
}

export class PublicationSupplyLocator extends DeckLocator {
  /** The help of a draw pile or of a supply of identical pieces is not browsed from piece to piece */
  navigationSorts = []

  rotateZ = JOURNEY_ROTATION

  getCoordinates(_location: Location, context: MaterialContext) {
    return onJourneyBoard(publicationSupplyOnBoard, context)
  }
}

export class CompassSupplyLocator extends PileLocator {
  radius = 1.5

  getCoordinates(_location: Location, context: MaterialContext) {
    return onJourneyBoard(compassSupplyOnBoard, context)
  }
}
