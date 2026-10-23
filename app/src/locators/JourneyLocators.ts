import { DeckLocator, DropAreaDescription, Locator, PileLocator } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import {
  compassSupplyOnBoard,
  getBeagleSpaceCoordinates,
  guideSupplyOnBoard,
  journeyBoardCenter,
  journeyColumns,
  journeyRows,
  onJourneyBoard,
  publicationSupplyOnBoard,
  theoryDeckOnBoard,
  theoryDisplayOnBoard,
  tileDeckCoordinates
} from './TableLayout'

export class JourneyBoardLocator extends Locator {
  coordinates = journeyBoardCenter
}

export class TileDeckLocator extends DeckLocator {
  coordinates = tileDeckCoordinates
}

export class JourneySpaceLocator extends Locator {
  getCoordinates(location: Location) {
    return onJourneyBoard({ x: journeyColumns[location.x!], y: journeyRows[location.y!] })
  }
}

export class BeagleSpaceLocator extends Locator {
  locationDescription = new DropAreaDescription({ width: 3.6, height: 2.6, borderRadius: 1.3 })

  getCoordinates(location: Location) {
    return getBeagleSpaceCoordinates(location.x!)
  }

  getRotateZ(location: Location) {
    const side = Math.floor(location.x! / 3)
    return side === 1 ? 90 : side === 3 ? -90 : 0
  }

}

export class TheoryDeckLocator extends DeckLocator {
  coordinates = onJourneyBoard(theoryDeckOnBoard)
}

export class TheoryDisplayLocator extends Locator {
  getCoordinates(location: Location) {
    return onJourneyBoard(theoryDisplayOnBoard[location.x!])
  }
}

export class GuideSupplyLocator extends PileLocator {
  coordinates = onJourneyBoard(guideSupplyOnBoard)
  radius = 1.2
}

export class PublicationSupplyLocator extends DeckLocator {
  coordinates = onJourneyBoard(publicationSupplyOnBoard)
}

export class CompassSupplyLocator extends PileLocator {
  coordinates = onJourneyBoard(compassSupplyOnBoard)
  radius = 1.5
}
