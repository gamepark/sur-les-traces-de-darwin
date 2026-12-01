import { DeckLocator, ItemContext, Locator, MaterialContext, PileLocator } from '@gamepark/react-game'
import { isMoveItemType, Location, MaterialItem, MaterialMove } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { TheoryPile, theoryPiles } from '@gamepark/sur-les-traces-de-darwin/rules/DevelopTheoryRule'
import { TheoryPileSeal } from '../material/TheoryPileSeal'
import { DragOnlyDropArea, tintedDragOnlyDropArea, tintedShineCss } from './dropArea'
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

/**
 * The two draw piles on their spaces of the scroll (the lower one is the dashed space); no offset between their cards.
 * A 7th Theory can be dragged onto either pile, to go underneath. Once chosen with its seal (see TheoryDescription), each
 * pile shows a seal (TheoryPileSeal) that puts it there: an empty pile too, since the place bears it, not its Theories.
 * The framework puts buttons on items only: the seal is the content of the place.
 */
export class TheoryPileDescription extends DragOnlyDropArea {
  constructor() {
    super({ width: 6.16, height: 3.42, extraCss: tintedShineCss })
  }

  content = TheoryPileSeal

  /** The move of the seal: the chosen Theory put under this pile */
  isChosenTheoryMove(move: MaterialMove, location: Location, context: MaterialContext) {
    const chosen = context.rules.material(MaterialType.Theory).selected().getIndexes()[0]
    return chosen !== undefined && isMoveItemType(MaterialType.Theory)(move) && move.itemIndex === chosen && this.isMoveToLocation(move, location, context)
  }
}

export class TheoryDeckLocator extends DeckLocator {
  /** The help of a draw pile or of a supply of identical pieces is not browsed from piece to piece */
  navigationSorts = []

  locationDescription = new TheoryPileDescription()

  getLocations() {
    return theoryPiles.map((id) => ({ type: LocationType.TheoryDeck, id }))
  }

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

/** A heap of Publications, like the Guides: no counter, its help tells how many are left */
export class PublicationSupplyLocator extends PileLocator {
  /** The help of a draw pile or of a supply of identical pieces is not browsed from piece to piece */
  navigationSorts = []

  radius = { x: 2, y: 1 }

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
