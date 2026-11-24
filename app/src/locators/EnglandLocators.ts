import { css } from '@emotion/react'
import { DeckLocator, ItemContext, ListLocator, LocationDescription, Locator, MaterialContext, PileLocator } from '@gamepark/react-game'
import { Location, MaterialItem } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { isCorrespondences } from '../expansion'
import bag from '../images/tokens/bag.webp'
import { BagHelp } from '../material/help/ExpansionHelps'
import { EnglandPileHelp } from '../material/help/EnglandPileHelp'
import {
  advancedPublicationSlots,
  classificationBagCoordinates,
  darwinSpaces,
  ENGLAND_ROTATION,
  englandAnimalPiles,
  englandBoardCenter,
  englandCharacterPiles,
  envelopeSupplyCoordinates,
  onBoards,
  onEnglandBoard,
  zoomOnHover
} from './TableLayout'

/** Correspondances expansion: the England board lies on the left of the Journey board; everything on it turns with it */
export class EnglandBoardLocator extends Locator {
  rotateZ = ENGLAND_ROTATION

  getCoordinates(_location: Location, context: MaterialContext) {
    return onBoards(englandBoardCenter, context)
  }
}

/** No place is drawn: the help of a pile, opened by a click on any of its tiles (see TileDescription.displayHelp) */
class EnglandPileDescription extends LocationDescription {
  width = 4.47
  height = 4.47
  help = EnglandPileHelp
}

/** The two face-up piles of Characters, and of Animals, on their printed spaces; the top one only can be taken */
abstract class EnglandPileLocator extends DeckLocator {
  locationDescription = new EnglandPileDescription()
  /** Only the top tile of a pile is known, the others lie face down: its help is not browsed from tile to tile */
  navigationSorts = []
  abstract piles: Record<number, { x: number; y: number }>
  rotateZ = ENGLAND_ROTATION
  gap = { x: -0.05, y: -0.05 }

  getCoordinates(location: Location, context: MaterialContext) {
    return onEnglandBoard(this.piles[location.id ?? 1], context)
  }

  getHoverTransform() {
    return zoomOnHover(2, ENGLAND_ROTATION)
  }
}

export class EnglandCharacterPileLocator extends EnglandPileLocator {
  piles = englandCharacterPiles
}

export class EnglandAnimalPileLocator extends EnglandPileLocator {
  piles = englandAnimalPiles
}

/** The Darwin token stands on its space of the map of England, reduced to fit it */
const DARWIN_ON_MAP_SCALE = 0.75

export class DarwinSpaceLocator extends Locator {
  rotateZ = ENGLAND_ROTATION

  getCoordinates(location: Location, context: MaterialContext) {
    return { ...onEnglandBoard(darwinSpaces[location.x!], context), z: 0.5 }
  }

  placeItem(item: MaterialItem, context: ItemContext) {
    return [...super.placeItem(item, context), `scale(${DARWIN_ON_MAP_SCALE})`]
  }
}

/** The 8 printed books: the 4 animal classes on the left column, the 4 ecosystems on the right one */
export class AdvancedPublicationSlotLocator extends Locator {
  rotateZ = ENGLAND_ROTATION

  getCoordinates(location: Location, context: MaterialContext) {
    return onEnglandBoard(advancedPublicationSlots[location.x!], context)
  }
}

export class EnvelopeSupplyLocator extends PileLocator {
  coordinates = envelopeSupplyCoordinates
  radius = 1.6
}

/** The picture of the cloth bag, above the Classifications it holds */
class BagDescription extends LocationDescription {
  width = 6
  height = 7.28
  image = bag
  help = BagHelp
  /** A picture of the bag: no light square on hover, only the pointer */
  extraCss = css`
    &&:hover {
      background-color: transparent;
    }
  `

  getCoordinates() {
    return { ...classificationBagCoordinates, z: 1 }
  }
}

/** The Classifications lie in the cloth bag, under its picture */
export class ClassificationBagLocator extends PileLocator {
  coordinates = classificationBagCoordinates
  radius = 1
  locationDescription = new BagDescription()

  /** The bag is on the table with the Correspondances expansion only */
  getLocations(context: MaterialContext) {
    return isCorrespondences(context.rules) ? [{ type: LocationType.ClassificationBag }] : []
  }

  /** Under the picture of the bag: a drawn token is seen coming out of it */
  getItemCoordinates(item: MaterialItem, context: ItemContext) {
    const coordinates = super.getItemCoordinates(item, context)
    return { ...coordinates, z: (coordinates.z ?? 0) - 1 }
  }
}

/** The Envelopes of a naturalist, a little fanned at the foot of the spine of the notebook */
export class EnvelopeSpaceLocator extends ListLocator {
  parentItemType = MaterialType.Notebook
  positionOnParent = { x: 46.5, y: 95 }
  gap = { x: 0.3, y: -0.05 }
  maxCount = 12

  getParentItem(location: Location, context: MaterialContext) {
    return context.material[MaterialType.Notebook]?.getStaticItems(context).find((item) => item.location.player === location.player)
  }
}
