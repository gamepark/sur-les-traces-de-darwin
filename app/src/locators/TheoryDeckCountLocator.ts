import { LocationDescription, Locator, MaterialContext } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { theoryPiles } from '@gamepark/sur-les-traces-de-darwin/rules/DevelopTheoryRule'
import { TheoryDeckCount } from '../material/TheoryDeckCount'
import { countShadowCss } from '../material/countStyles'
import { JOURNEY_ROTATION, onJourneyBoard, theoryDeckOnBoard } from './TableLayout'

class TheoryDeckCountDescription extends LocationDescription {
  extraCss = countShadowCss
  width = 1.85
  height = 1.15
  content = TheoryDeckCount
}

/** How many Theories are left in each draw pile of the Journey board: the slip of the counters, across the bottom right corner of its banner */
export class TheoryDeckCountLocator extends Locator {
  locationDescription = new TheoryDeckCountDescription()

  getLocations(context: MaterialContext) {
    return theoryPiles
      .filter((pile) => context.rules.material(MaterialType.Theory).location((l) => l.type === LocationType.TheoryDeck && l.id === pile).length)
      .map((id) => ({ type: LocationType.TheoryDeckCount, id }))
  }

  getCoordinates(location: Location, context: MaterialContext) {
    const pile = theoryDeckOnBoard[location.id as number]
    return { ...onJourneyBoard({ x: pile.x + 2.3, y: pile.y + 1.35 }, context), z: 2 }
  }

  rotateZ = JOURNEY_ROTATION - 5
}
