import { TokenDescription } from '@gamepark/react-game'
import compass from '../images/tokens/compass.webp'
import darwin from '../images/tokens/darwin.webp'
import guide1 from '../images/tokens/guide-1.webp'
import guide2 from '../images/tokens/guide-2.webp'
import guide3 from '../images/tokens/guide-3.webp'
import guide4 from '../images/tokens/guide-4.webp'
import guide5 from '../images/tokens/guide-5.webp'
import guide6 from '../images/tokens/guide-6.webp'
import guide7 from '../images/tokens/guide-7.webp'
import guide8 from '../images/tokens/guide-8.webp'
import guide9 from '../images/tokens/guide-9.webp'
import guide10 from '../images/tokens/guide-10.webp'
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

/** Tokens at 100 px per cm, shadow included */
export class CompassDescription extends TokenDescription {
  width = 2.07
  height = 2.44
  image = compass
  transparency = true
}

export class GuideDescription extends TokenDescription {
  width = 2.34
  height = 2.9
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
  transparency = true
}

export class PublicationDescription extends TokenDescription {
  width = 2.91
  height = 3.38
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
    16: publication16
  }
  transparency = true
}

export class DarwinTokenDescription extends TokenDescription {
  width = 4.47
  height = 4.39
  image = darwin
  transparency = true
}

export const compassDescription = new CompassDescription()
export const guideDescription = new GuideDescription()
export const publicationDescription = new PublicationDescription()
export const darwinTokenDescription = new DarwinTokenDescription()
