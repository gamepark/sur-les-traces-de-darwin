import { GameTheme } from '@gamepark/react-game'
import sketchBackground from '../images/sketch-background.jpg'

/**
 * The naturalist's desk: the sketch paper printed inside the box (Darwin's animals in pencil) under the boards
 */
export const theme: Partial<GameTheme> = {
  root: {
    fontFamily: 'Mulish',
    background: { image: sketchBackground, overlay: 'rgba(40, 28, 12, 0.35)' }
  }
}
