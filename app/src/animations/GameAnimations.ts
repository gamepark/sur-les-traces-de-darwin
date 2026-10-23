import { MaterialGameAnimations } from '@gamepark/react-game'
import { isMoveItem } from '@gamepark/rules-api'

export const gameAnimations = new MaterialGameAnimations()

/** The notebooks lie askew and overlap: a piece flies over them in an arc, instead of sliding under one on its way */
gameAnimations.configure((move) => isMoveItem(move)).arc(15)
