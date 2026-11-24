import { tintedDropArea } from './dropArea'
import { ItemContext, ListLocator, LocationDescription, Locator, MaterialContext } from '@gamepark/react-game'
import { Location, MaterialItem } from '@gamepark/rules-api'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { PublicationsHelp } from '../material/help/PublicationsHelp'
import { BAND_HEIGHT, BOARD_HEIGHT, BOARD_WIDTH, getNotebookPlacement, rotateAround, zoomOnHover } from './TableLayout'

/** My notebook at full size, the opponents' ones smaller, each a little askew: the items on them follow */
export class NotebookLocator extends Locator {
  getCoordinates(location: Location, context: MaterialContext) {
    const { x, y } = getNotebookPlacement(location.player!, context)
    return { x, y }
  }

  getRotateZ(location: Location, context: MaterialContext) {
    return getNotebookPlacement(location.player!, context).rotation
  }

  placeItem(item: MaterialItem, context: ItemContext) {
    const transform = super.placeItem(item, context)
    const { scale } = getNotebookPlacement(item.location.player!, context)
    if (scale !== 1) transform.push(`scale(${scale})`)
    return transform
  }
}

/** Positions are measured on the notebook image, in % of its size */
abstract class OnNotebookLocator extends ListLocator {
  parentItemType = MaterialType.Notebook

  getParentItem(location: Location, context: MaterialContext) {
    return context.material[MaterialType.Notebook]?.getStaticItems(context).find((item) => item.location.player === location.player)
  }

  /** Tiles and Theories grow on hover; on a smaller notebook, as much more */
  getHoverTransform(item: MaterialItem, context: ItemContext) {
    if (context.type !== MaterialType.Tile && context.type !== MaterialType.Theory) return []
    const { scale, rotation } = getNotebookPlacement(item.location.player!, context)
    return zoomOnHover(2 / scale, rotation)
  }
}

/** The printed space of a tile, where a dragged tile can be dropped */
const tileSpace = tintedDropArea({ width: 4.5, height: 4.5, borderRadius: 0.4 })

/** Each animal studied on a space is laid a little further on the pile */
export const STACK_SHIFT = 0.15

/** Centres of the 16 coloured frames, measured on the notebook (outer edges of the frames) */
export const animalColumns = [26.26, 42.11, 57.95, 73.8]
export const animalRows = [12.14, 33.92, 55.79, 77.57]

/** Columns America, Africa, Asia, Oceania; rows Bird, Mammal, Reptile, Arthropod; a studied animal is piled on the previous ones (rulebook p. 10) */
export class AnimalSpaceLocator extends OnNotebookLocator {
  locationDescription = tileSpace

  getPositionOnParent(location: Location) {
    return { x: animalColumns[location.x!], y: animalRows[location.y!] }
  }

  getItemCoordinates(item: MaterialItem) {
    const z = item.location.z ?? 0
    return { x: z * STACK_SHIFT, y: z * STACK_SHIFT, z: z * 0.05 }
  }
}

/**
 * Correspondances expansion: a Classification token lies on the right edge of its space, over the tiles, above the
 * victory points printed on the bottom right corner of the animal; the Character token on the first character space
 */
export class ClassificationSpaceLocator extends OnNotebookLocator {
  getPositionOnParent(location: Location) {
    if (location.x === undefined) return { x: 14.4, y: 20.5 }
    return { x: animalColumns[location.x] + 4.4, y: animalRows[location.y!] + 0.5 }
  }

  getItemCoordinates() {
    return { x: 0, y: 0, z: 1 }
  }
}

/**
 * A Classification just drawn from the bag shows in the middle of the notebook, then goes to its space. Placed on the
 * table, not as a child of the notebook: the framework would then compute the start of its flight from the notebook, and
 * the token would rise from inside it instead of coming out of the bag.
 */
export class ClassificationDrawLocator extends Locator {
  getCoordinates(location: Location, context: MaterialContext) {
    const { x, y, scale, rotation } = getNotebookPlacement(location.player as PlayerColor, context)
    // At 45 % of the height of the notebook, in the middle of its width
    return { ...rotateAround({ x, y }, { x: 0, y: -0.05 * BOARD_HEIGHT * scale }, rotation), z: 2 }
  }

  getRotateZ(location: Location, context: MaterialContext) {
    return getNotebookPlacement(location.player as PlayerColor, context).rotation
  }

  /** As large as on its notebook: the small notebooks of the other naturalists are scaled down */
  placeItem(item: MaterialItem, context: ItemContext) {
    const transform = super.placeItem(item, context)
    const { scale } = getNotebookPlacement(item.location.player as PlayerColor, context)
    if (scale !== 1) transform.push(`scale(${scale})`)
    return transform
  }
}

export class CharacterSpaceLocator extends OnNotebookLocator {
  locationDescription = tileSpace
  positionOnParent = { x: 10.56, y: 28.51 }
  gap = { y: 4.97 }
}

/**
 * The Theories on the 6 red tabs printed at the right edge of the notebook, measured on the notebook: the beige band of
 * the banner on the beige band of its tab (from 91 px, every 171.4 px), its faded end on the tab
 */
export class TheorySpaceLocator extends OnNotebookLocator {
  /** A dragged Theory lands on the next free tab, not anywhere on the notebook */
  locationDescription = tintedDropArea({ width: 6.16, height: 3.42 })
  positionOnParent = { x: 90.45, y: 7.804 }
  gap = { y: 3.428 }

  getLocationCoordinates(location: Location, context: MaterialContext, index = location.x ?? this.countListItems(location, context)) {
    return super.getLocationCoordinates(location, context, index)
  }
}

/**
 * The printed book, measured on the notebook image: 195 to 496 px wide, 47 to 284 px high; the first Publication covers
 * it exactly. The advanced Publications of the Correspondances expansion pile above the others, a little shifted.
 */
class PublicationsDescription extends LocationDescription {
  width = 3.32
  height = 2.85
  help = PublicationsHelp
}

export class PublicationSpaceLocator extends OnNotebookLocator {
  /** No place is drawn: its help shows all the Publications of the pile (see PublicationDescription.displayHelp) */
  locationDescription = new PublicationsDescription()
  positionOnParent = { x: 10.42, y: 7.1 }
  gap = { z: 0.05 }

  getItemCoordinates(item: MaterialItem, context: ItemContext) {
    const coordinates = super.getItemCoordinates(item, context)
    if (context.type !== MaterialType.AdvancedPublication) return coordinates
    return { ...coordinates, x: (coordinates.x ?? 0) + 0.35, y: (coordinates.y ?? 0) + 0.35, z: (coordinates.z ?? 0) + 1 }
  }
}

/** The 2 printed Guide ovals, measured on the notebook image: centred at 232.5 px and 449 px, at 2138 px */
export class GuideSpaceLocator extends OnNotebookLocator {
  positionOnParent = { x: 6.98, y: 91.68 }
  gap = { x: 2.165 }
}

/** The 5 printed Compass outlines, measured on the notebook image: centred at 2012.5 px then every 196.8 px, at 2207 px */
export class SurveySpaceLocator extends OnNotebookLocator {
  positionOnParent = { x: 60.42, y: 94.64 }
  gap = { x: 1.968 }
}

/** The printed Darwin token is 4.2 cm wide: on the band of its owner it is reduced, standing out of the band */
const DARWIN_ON_BAND_SCALE = 0.6
const DARWIN_TOKEN_WIDTH = 4.24

/** The Darwin token straddles the right end of the band of the naturalist who controls it, above the band (laid 1 em up), standing straight */
export class DarwinTokenSpaceLocator extends Locator {
  getCoordinates(location: Location, context: MaterialContext) {
    const { x, y, scale, rotation } = getNotebookPlacement(location.player!, context)
    const onBand = { x: (BOARD_WIDTH * scale) / 2 - (DARWIN_TOKEN_WIDTH * DARWIN_ON_BAND_SCALE) / 2 - 0.15, y: -(BOARD_HEIGHT * scale) / 2 - BAND_HEIGHT / 2 }
    return { ...rotateAround({ x, y }, onBand, rotation), z: 2 }
  }

  placeItem(item: MaterialItem, context: ItemContext) {
    return [...super.placeItem(item, context), `scale(${DARWIN_ON_BAND_SCALE})`]
  }
}
