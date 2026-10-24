import { isMoveItem, MaterialMove } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'

/** What a move of the action brings to the naturalist: Guides, a Compass, the Darwin token, Publications */
export const isGain = (move: MaterialMove) =>
  isMoveItem(move) &&
  ((move.itemType === MaterialType.Guide && move.location.type === LocationType.GuideSpace) ||
    (move.itemType === MaterialType.Compass && move.location.type === LocationType.SurveySpace) ||
    (move.itemType === MaterialType.Publication && move.location.type === LocationType.PublicationSpace) ||
    move.itemType === MaterialType.DarwinToken)
