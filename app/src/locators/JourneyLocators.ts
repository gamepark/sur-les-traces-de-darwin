import { DeckLocator, DropAreaDescription, ItemContext, Locator, PileLocator } from '@gamepark/react-game'
import { Location, MaterialItem } from '@gamepark/rules-api'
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
   * Facing left (the bottom and the left side, or any side after sailing back with a Guide) is a half turn about the
   * vertical axis, part of the move: the Beagle turns about on its way, never once it has arrived. The framework drops
   * the rotations to lay the buttons, so they are not mirrored.
   */
  placeItem(item: MaterialItem, context: ItemContext) {
    const transform = super.placeItem(item, context)
    const facingLeft = (Math.floor(item.location.x! / 3) >= 2) !== !!item.location.rotation
    transform.push(`rotateY(${facingLeft ? 180 : 0}deg)`)
    return transform
  }
}

/** No offset between the cards of the pile: the top card lies exactly on the dashed space of the scroll */
export class TheoryDeckLocator extends DeckLocator {
  /** The help of a draw pile or of a supply of identical pieces is not browsed from piece to piece */
  navigationSorts = []

  coordinates = onJourneyBoard(theoryDeckOnBoard)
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
