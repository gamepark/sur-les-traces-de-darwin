import { MaterialGameAnimations } from '@gamepark/react-game'
import { isMoveItem, isMoveItemsAtOnce, MaterialMove } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'

export const gameAnimations = new MaterialGameAnimations()

/** Probe (rulebook p. 9): the 3 tiles go under the draw pile; their arc lands before the pile and they slide flat beneath it */
gameAnimations.configure((move: MaterialMove) => isMoveItemsAtOnce(move) && move.location.type === LocationType.TileDeck).arc({ height: 15, landAt: 0.7 })

/** The notebooks lie askew and overlap: a piece flies over them in an arc, instead of sliding under one on its way */
gameAnimations.configure((move) => isMoveItem(move)).arc(15)
