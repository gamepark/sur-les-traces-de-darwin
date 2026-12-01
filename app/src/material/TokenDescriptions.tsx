import { css } from '@emotion/react'
import { ItemContext, TokenDescription } from '@gamepark/react-game'
import { isMoveItemType, MaterialItem, MaterialMove } from '@gamepark/rules-api'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { GuideSeal } from './GuideSeal'
import compass from '../images/tokens/compass.webp'
import darwin from '../images/tokens/darwin.webp'
import guide1 from '../images/tokens/guide-1.jpg'
import guide2 from '../images/tokens/guide-2.jpg'
import guide3 from '../images/tokens/guide-3.jpg'
import guide4 from '../images/tokens/guide-4.jpg'
import guide5 from '../images/tokens/guide-5.jpg'
import guide6 from '../images/tokens/guide-6.jpg'
import guide7 from '../images/tokens/guide-7.jpg'
import guide8 from '../images/tokens/guide-8.jpg'
import guide9 from '../images/tokens/guide-9.jpg'
import guide10 from '../images/tokens/guide-10.jpg'
import publication1 from '../images/tokens/publication-1.webp'
import publication2 from '../images/tokens/publication-2.webp'
import publication3 from '../images/tokens/publication-3.webp'
import publication4 from '../images/tokens/publication-4.webp'
import publication5 from '../images/tokens/publication-5.webp'
import publication6 from '../images/tokens/publication-6.webp'
import publication7 from '../images/tokens/publication-7.webp'
import publication8 from '../images/tokens/publication-8.webp'
import publication9 from '../images/tokens/publication-9.webp'
import publication10 from '../images/tokens/publication-10.webp'
import publication11 from '../images/tokens/publication-11.webp'
import publication12 from '../images/tokens/publication-12.webp'
import publication13 from '../images/tokens/publication-13.webp'
import publication14 from '../images/tokens/publication-14.webp'
import publication15 from '../images/tokens/publication-15.webp'
import publication16 from '../images/tokens/publication-16.webp'
import advancedPublication1 from '../images/tokens/advanced-publication-1.webp'
import advancedPublication2 from '../images/tokens/advanced-publication-2.webp'
import advancedPublication3 from '../images/tokens/advanced-publication-3.webp'
import advancedPublication4 from '../images/tokens/advanced-publication-4.webp'
import advancedPublication5 from '../images/tokens/advanced-publication-5.webp'
import advancedPublication6 from '../images/tokens/advanced-publication-6.webp'
import advancedPublication7 from '../images/tokens/advanced-publication-7.webp'
import advancedPublication8 from '../images/tokens/advanced-publication-8.webp'
import advancedPublication9 from '../images/tokens/advanced-publication-9.webp'
import { AdvancedPublication, isAdvancedPublication } from '@gamepark/sur-les-traces-de-darwin/material/AdvancedPublication'
import { CompassHelp, DarwinTokenHelp, GuideHelp } from './help/TokenHelps'
import { PublicationHelp } from './help/PublicationHelp'
import { snapOnViewChange } from './snapOnViewChange'
import { compassStock } from './stocks'

/**
 * Tokens at 100 px per cm. Irregular shapes (compass, publication, Darwin token) carry their cardboard shadow, baked in
 * the image (2 mm on each side). The Guides are ovals: a JPG with no margin, the ellipse drawn by the CSS.
 */
/** The Compasses of the board are an unlimited stock (see stocks.ts) */
export class CompassDescription extends TokenDescription {
  help = CompassHelp
  staticItem = compassStock
  stockLocation = compassStock.location

  getItemExtraCss(item: MaterialItem) {
    return snapOnViewChange(item)
  }

  width = 2
  height = 2.36
  image = compass
  transparency = true
}

export class GuideDescription extends TokenDescription {
  help = GuideHelp

  getItemExtraCss(item: MaterialItem) {
    return snapOnViewChange(item)
  }

  width = 1.91
  height = 2.47
  images = {
    1: guide1,
    2: guide2,
    3: guide3,
    4: guide4,
    5: guide5,
    6: guide6,
    7: guide7,
    8: guide8,
    9: guide9,
    10: guide10
  }

  getFrontExtraCss() {
    return ovalCss
  }

  menuAlwaysVisible = true

  /** The Guide that can be used this turn carries a seal to discard it (it can be dragged to the board as well) */
  getItemMenu(_item: MaterialItem, context: ItemContext, legalMoves: MaterialMove[]) {
    const move = legalMoves.find((move) => isMoveItemType(MaterialType.Guide)(move) && move.itemIndex === context.index)
    if (!move) return
    return <GuideSeal move={move} />
  }
}

export class PublicationDescription extends TokenDescription {
  /** A Publication opens the same help wherever it lies, on the board or in a notebook */
  help = PublicationHelp

  getItemExtraCss(item: MaterialItem) {
    return snapOnViewChange(item)
  }

  width = 3.32
  height = 2.85
  images = {
    1: publication1,
    2: publication2,
    3: publication3,
    4: publication4,
    5: publication5,
    6: publication6,
    7: publication7,
    8: publication8,
    9: publication9,
    10: publication10,
    11: publication11,
    12: publication12,
    13: publication13,
    14: publication14,
    15: publication15,
    16: publication16,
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

  /** The advanced Publications of Correspondances are printed a little larger */
  getSize(id: number) {
    return isAdvancedPublication(id) ? { width: 3.4, height: 2.92 } : { width: this.width, height: this.height }
  }
}

export class DarwinTokenDescription extends TokenDescription {
  help = DarwinTokenHelp

  getItemExtraCss(item: MaterialItem) {
    return snapOnViewChange(item)
  }

  width = 4.24
  height = 4.41
  image = darwin
  transparency = true
}

export const compassDescription = new CompassDescription()
export const guideDescription = new GuideDescription()
export const publicationDescription = new PublicationDescription()
export const darwinTokenDescription = new DarwinTokenDescription()

const ovalCss = css`
  border-radius: 50%;
`
