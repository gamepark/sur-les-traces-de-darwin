import { DeckLocator, DropAreaDescription, Locator, PileLocator } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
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

  getRotateZ(location: Location) {
    const side = Math.floor(location.x! / 3)
    return (side === 1 ? 90 : side === 3 ? -90 : 0) + JOURNEY_ROTATION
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

/** The books are laid open on their printed space, as on the notebook */
export class PublicationSupplyLocator extends DeckLocator {
  /** The help of a draw pile or of a supply of identical pieces is not browsed from piece to piece */
  navigationSorts = []

  coordinates = onJourneyBoard(publicationSupplyOnBoard)
  rotateZ = JOURNEY_ROTATION + 90
}

export class CompassSupplyLocator extends PileLocator {
  coordinates = onJourneyBoard(compassSupplyOnBoard)
  radius = 1.5
}
