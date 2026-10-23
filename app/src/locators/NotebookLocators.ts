import { ItemContext, ListLocator, DropAreaDescription, Locator, MaterialContext } from '@gamepark/react-game'
import { Location, MaterialItem } from '@gamepark/rules-api'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { getNotebookPlacement } from './TableLayout'

/** My notebook in full size, the opponents' ones at half size: the scale also applies to the items on them */
export class NotebookLocator extends Locator {
  getCoordinates(location: Location, context: MaterialContext) {
    const { x, y } = getNotebookPlacement(location.player!, context)
    return { x, y }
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
}

/** The printed space of a tile, where a dragged tile can be dropped */
const tileSpace = new DropAreaDescription({ width: 4.5, height: 4.5, borderRadius: 0.4 })

const animalColumns = [26.41, 42.14, 57.98, 73.77]
const animalRows = [12.09, 33.92, 55.75, 77.62]

/** Columns America, Africa, Asia, Oceania; rows Bird, Mammal, Reptile, Arthropod; a studied animal stacks on the previous ones */
export class AnimalSpaceLocator extends OnNotebookLocator {
  locationDescription = tileSpace

  getPositionOnParent(location: Location) {
    return { x: animalColumns[location.x!], y: animalRows[location.y!] }
  }

  getItemCoordinates(item: MaterialItem) {
    const z = item.location.z ?? 0
    return { x: z * 0.15, y: z * 0.15, z: z * 0.05 }
  }
}

export class CharacterSpaceLocator extends OnNotebookLocator {
  locationDescription = tileSpace
  positionOnParent = { x: 10.56, y: 28.51 }
  gap = { y: 4.97 }
}

/** The Theories along the red tabs, past the right edge of the notebook */
export class TheorySpaceLocator extends OnNotebookLocator {
  positionOnParent = { x: 101, y: 7.5 }
  gap = { y: 3.6 }
}

export class PublicationSpaceLocator extends OnNotebookLocator {
  positionOnParent = { x: 10.62, y: 7.89 }
  gap = { x: 0.05, y: -0.05, z: 0.05 }
}

export class GuideSpaceLocator extends OnNotebookLocator {
  positionOnParent = { x: 7.35, y: 92.24 }
  gap = { x: 2.16 }
}

export class SurveySpaceLocator extends OnNotebookLocator {
  positionOnParent = { x: 61.04, y: 94.25 }
  gap = { x: 1.95 }
}

/** The Darwin token stands by the top left corner of the notebook of the naturalist who controls it */
export class DarwinTokenSpaceLocator extends OnNotebookLocator {
  positionOnParent = { x: -6.5, y: 10 }
}
