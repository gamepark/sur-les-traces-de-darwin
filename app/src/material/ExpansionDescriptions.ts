import { css } from '@emotion/react'
import { BoardDescription, ItemContext, MaterialContext, TokenDescription } from '@gamepark/react-game'
import { MaterialItem, MaterialMoveBuilder } from '@gamepark/rules-api'
import { AdvancedPublication } from '@gamepark/sur-les-traces-de-darwin/material/AdvancedPublication'
import { Classification } from '@gamepark/sur-les-traces-de-darwin/material/Classification'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { isCorrespondences } from '../expansion'
import england from '../images/boards/england.jpg'
import advancedPublication1 from '../images/tokens/advanced-publication-1.webp'
import advancedPublication2 from '../images/tokens/advanced-publication-2.webp'
import advancedPublication3 from '../images/tokens/advanced-publication-3.webp'
import advancedPublication4 from '../images/tokens/advanced-publication-4.webp'
import advancedPublication5 from '../images/tokens/advanced-publication-5.webp'
import advancedPublication6 from '../images/tokens/advanced-publication-6.webp'
import advancedPublication7 from '../images/tokens/advanced-publication-7.webp'
import advancedPublication8 from '../images/tokens/advanced-publication-8.webp'
import advancedPublication9 from '../images/tokens/advanced-publication-9.webp'
import classificationBack from '../images/tokens/classification-back.jpg'
import envelope from '../images/tokens/envelope.jpg'
import { ENGLAND_HEIGHT, ENGLAND_WIDTH } from '../locators/TableLayout'
import { onDeskCss } from './BoardDescriptions'
import { AdvancedPublicationHelp, ClassificationHelp, EnglandBoardHelp, EnvelopeHelp } from './help/ExpansionHelps'
import { snapOnViewChange } from './snapOnViewChange'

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

/** The Envelopes are identical: a single item with a quantity in each place */
export class EnvelopeDescription extends TokenDescription {
  help = EnvelopeHelp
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

/** The advanced Publications, open books like the Publications: an irregular shape with its shadow baked in */
export class AdvancedPublicationDescription extends TokenDescription {
  help = AdvancedPublicationHelp

  /** A click on the pile of a notebook opens the help of the pile, with all its Publications, rather than the one on top */
  displayHelp(item: MaterialItem, context: ItemContext) {
    if (item.location.type !== LocationType.PublicationSpace) return super.displayHelp(item, context)
    return MaterialMoveBuilder.displayLocationHelp({ type: LocationType.PublicationSpace, player: item.location.player })
  }
  width = 3.4
  height = 2.92
  images: Record<AdvancedPublication, string> = {
    [AdvancedPublication.RedPanda]: advancedPublication1,
    [AdvancedPublication.ChileanFlamingo]: advancedPublication2,
    [AdvancedPublication.CoconutCrab]: advancedPublication3,
    [AdvancedPublication.AfricanFishEagle]: advancedPublication4,
    [AdvancedPublication.TitanBeetle]: advancedPublication5,
    [AdvancedPublication.CrocodileMonitor]: advancedPublication6,
    [AdvancedPublication.SouthIslandTakahe]: advancedPublication7,
    [AdvancedPublication.FrillNeckedLizard]: advancedPublication8,
    [AdvancedPublication.TasmanianDevil]: advancedPublication9
  }
  transparency = true

  getItemExtraCss(item: MaterialItem) {
    return snapOnViewChange(item)
  }
}

export const englandBoardDescription = new EnglandBoardDescription()
export const envelopeDescription = new EnvelopeDescription()
export const classificationDescription = new ClassificationDescription()
export const advancedPublicationDescription = new AdvancedPublicationDescription()

const inBagCss = css`
  pointer-events: none;
`
