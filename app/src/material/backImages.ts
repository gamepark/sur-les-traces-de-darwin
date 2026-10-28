import frenchTheoryBack from '../images/fr/theories/theory-back.webp'
import frenchTileBack from '../images/fr/tiles/tile-back.jpg'
import theoryBack from '../images/theories/theory-back.webp'
import tileBack from '../images/tiles/tile-back.jpg'
import { byEdition } from './edition'

/** The backs print the titles of the game and of the book: drawn from the edition of the language played */
export const theoryBackImage = () => byEdition(theoryBack, frenchTheoryBack)

export const tileBackImage = () => byEdition(tileBack, frenchTileBack)
