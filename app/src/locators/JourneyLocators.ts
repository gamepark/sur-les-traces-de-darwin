import { DeckLocator, DropAreaDescription, ItemContext, Locator, PileLocator } from '@gamepark/react-game'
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
  coordinates = journeyBoardCenter
  rotateZ = JOURNEY_ROTATION
}

export class TileDeckLocator extends DeckLocator {
  /** The help of a draw pile or of a supply of identical pieces is not browsed from piece to piece */
  navigationSorts = []

  coordinates = tileDeckCoordinates
  rotateZ = TILE_DECK_ROTATION
}

export class JourneySpaceLocator extends Locator {
  rotateZ = JOURNEY_ROTATION

  getCoordinates(location: Location) {
    return onJourneyBoard({ x: journeyColumns[location.x!], y: journeyRows[location.y!] })
  }

  getHoverTransform() {
    return zoomOnHover()
  }
}

export class BeagleSpaceLocator extends Locator {
  locationDescription = new DropAreaDescription({ width: 3.6, height: 2.6, borderRadius: 1.3 })

  getCoordinates(location: Location) {
    return getBeagleSpaceCoordinates(location.x!)
  }

  /** The bow follows the arrows: right along the top, down the right side, left along the bottom, up the left side */
  getRotateZ(location: Location) {
    return (Math.floor(location.x! / 3) % 2 ? 90 : 0) + JOURNEY_ROTATION
  }

  /**
   * The Beagle is printed with its bow to the left. Along the top and down the right side it sails the other way: a half
   * turn about the vertical axis, part of the move, so that it turns about on its way, never once it has arrived; sailing
   * back with a Guide turns it about too. The framework drops the rotations to lay the buttons, so they are not mirrored.
   */
  placeItem(item: MaterialItem, context: ItemContext) {
    const transform = super.placeItem(item, context)
    const bowRight = (Math.floor(item.location.x! / 3) < 2) !== !!item.location.rotation
    transform.push(`rotateY(${bowRight ? 180 : 0}deg)`)
    return transform
  }
}

/** The two draw piles on their spaces of the scroll (the lower one is the dashed space); no offset between their cards */
export class TheoryDeckLocator extends DeckLocator {
  /** The help of a draw pile or of a supply of identical pieces is not browsed from piece to piece */
  navigationSorts = []

  getCoordinates(location: Location) {
    return onJourneyBoard(theoryDeckOnBoard[(location.id as TheoryPile) ?? TheoryPile.First])
  }

  rotateZ = JOURNEY_ROTATION
  gap = { x: 0, y: 0 }
}

export class TheoryDisplayLocator extends Locator {
  rotateZ = JOURNEY_ROTATION

  getCoordinates(location: Location) {
    return onJourneyBoard(theoryDisplayOnBoard[location.x!])
  }

  getHoverTransform() {
    return zoomOnHover()
  }
}

export class GuideSupplyLocator extends PileLocator {
  coordinates = onJourneyBoard(guideSupplyOnBoard)
  radius = 1.2
}

export class PublicationSupplyLocator extends DeckLocator {
  /** The help of a draw pile or of a supply of identical pieces is not browsed from piece to piece */
  navigationSorts = []

  coordinates = onJourneyBoard(publicationSupplyOnBoard)
  rotateZ = JOURNEY_ROTATION
}

export class CompassSupplyLocator extends PileLocator {
  coordinates = onJourneyBoard(compassSupplyOnBoard)
  radius = 1.5
}
