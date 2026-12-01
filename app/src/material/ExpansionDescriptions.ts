import { css } from '@emotion/react'
import { BoardDescription, MaterialContext, TokenDescription } from '@gamepark/react-game'
import { MaterialItem } from '@gamepark/rules-api'
import { Classification } from '@gamepark/sur-les-traces-de-darwin/material/Classification'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { isCorrespondences } from '../expansion'
import england from '../images/boards/england.jpg'
import classificationBack from '../images/tokens/classification-back.jpg'
import envelope from '../images/tokens/envelope.jpg'
import { ENGLAND_HEIGHT, ENGLAND_WIDTH } from '../locators/TableLayout'
import { onDeskCss } from './BoardDescriptions'
import { ClassificationHelp, EnglandBoardHelp, EnvelopeHelp } from './help/ExpansionHelps'
import { snapOnViewChange } from './snapOnViewChange'
import { envelopeStock } from './stocks'

/** Correspondances expansion: the England board, at 100 px per cm like the other boards, when the expansion is played */
export class EnglandBoardDescription extends BoardDescription {
  help = EnglandBoardHelp
  width = ENGLAND_WIDTH
  height = ENGLAND_HEIGHT
  image = england

  getStaticItems(context: MaterialContext) {
    return isCorrespondences(context.rules) ? [{ location: { type: LocationType.EnglandBoard } }] : []
  }

  getFrontExtraCss() {
    return onDeskCss
  }
}

/** Their supply near the England board is an unlimited stock (see stocks.ts). The Envelopes are identical: a single item with a quantity in a notebook, created when taken and deleted when spent */
export class EnvelopeDescription extends TokenDescription {
  help = EnvelopeHelp
  stockLocation = envelopeStock.location

  getStaticItems(context: MaterialContext) {
    return isCorrespondences(context.rules) ? [envelopeStock] : []
  }
  width = 2.59
  height = 1.49
  borderRadius = 0.1
  image = envelope

  getItemExtraCss(item: MaterialItem) {
    return snapOnViewChange(item)
  }
}

const classificationImages = import.meta.glob<string>('../images/tokens/classification-[0-9]*.jpg', { eager: true, import: 'default' })

/** A round token: its coloured face shows the space it belongs to, its back is worth 2 VP once validated (rotation) */
export class ClassificationDescription extends TokenDescription {
  help = ClassificationHelp
  width = 2
  height = 2
  borderRadius = 1
  images = Object.fromEntries(
    Object.entries(classificationImages).map(([file, image]) => [Number(file.match(/classification-(\d+)/)![1]), image])
  ) as Record<Classification, string>
  backImage = classificationBack

  /** In the bag, a token is unknown: its back, under the picture of the bag, so that a drawn token is seen coming out of it */
  getImage(id: Classification) {
    return id === undefined ? classificationBack : super.getImage(id)
  }

  isFlipped(item: Partial<MaterialItem>, context: MaterialContext) {
    return !!item.location?.rotation || super.isFlipped(item, context)
  }

  /** The tokens in the bag lie under its picture, which stands for them: they cannot be picked there */
  getItemExtraCss(item: MaterialItem) {
    return item.location.type === LocationType.ClassificationBag ? inBagCss : snapOnViewChange(item)
  }
}

export const englandBoardDescription = new EnglandBoardDescription()
export const envelopeDescription = new EnvelopeDescription()
export const classificationDescription = new ClassificationDescription()

const inBagCss = css`
  pointer-events: none;
`
