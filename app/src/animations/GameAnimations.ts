import { MaterialGameAnimations } from '@gamepark/react-game'
import { isMoveItem, isMoveItemsAtOnce, isMoveItemType, MaterialMove } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { beagleVoyage, getBeagleSail, SAIL_CORNER_DURATION, SAIL_SPACE_DURATION } from './beagleVoyage'

export const gameAnimations = new MaterialGameAnimations()

/** Probe (rulebook p. 9): the 3 tiles go under the draw pile; their arc lands before the pile and they slide flat beneath it */
gameAnimations.configure((move: MaterialMove) => isMoveItemsAtOnce(move) && move.location.type === LocationType.TileDeck).arc({ height: 15, landAt: 0.7 })

/**
 * The Beagle sails round the board, never across it, for as long as its way: a duration is set per builder, so there
 * is one for each number of spaces sailed (1 to 3) and of corners rounded (0 or 1). Not when the player dropped it on
 * its new space: it settles from where it was dropped, as any dropped piece
 */
for (const steps of [1, 2, 3]) {
  for (const corners of [0, 1]) {
    gameAnimations
      .configure((move, context) => {
        if (!isMoveItemType(MaterialType.Beagle)(move)) return false
        if (context.rules.game.droppedItems?.some((item) => item.type === MaterialType.Beagle)) return false
        const sail = getBeagleSail(context.rules, move)
        return sail.steps === steps && sail.corners === corners
      })
      .duration(steps * SAIL_SPACE_DURATION + corners * SAIL_CORNER_DURATION)
      .itemAnimation(beagleVoyage)
  }
}

/**
 * A Classification drawn from the bag: a token in the bag is not drawn (the picture of the bag stands for it), so it is
 * animated once out of it, from the bag to the middle of the notebook, rather than appearing there
 */
gameAnimations
  .configure((move) => isMoveItemType(MaterialType.Classification)(move) && move.location.type === LocationType.ClassificationDraw)
  .postMove()
  .arc(15)

/** The notebooks lie askew and overlap: a piece flies over them in an arc, instead of sliding under one on its way */
gameAnimations.configure((move) => isMoveItem(move)).arc(15)
