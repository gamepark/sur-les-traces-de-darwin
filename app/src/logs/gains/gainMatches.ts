import { CreateItem, getEnumValues, isCreateItem, isMoveItem, MaterialMove, MoveItem } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { LogContext, rulesOf } from '../logHelpers'
import { GainKind } from './GainKind'

/** What is known when a gain is told: the state of the game, and all the consequences of the action */
export type GainContext = { rules: SurLesTracesDeDarwinRules; consequences: MaterialMove[] }

/** A gain is a piece moved to the notebook, or created there when its supply is unlimited (Compasses, Envelopes) */
export type GainMove = MoveItem | CreateItem

export const isGainMove = (move: MaterialMove): move is GainMove => isMoveItem(move) || isCreateItem(move)

const isMove = (move: GainMove, type: MaterialType, location: LocationType): move is MoveItem =>
  isMoveItem(move) && move.itemType === type && move.location.type === location

const isCreation = (move: GainMove, type: MaterialType, location: LocationType): move is CreateItem =>
  isCreateItem(move) && move.itemType === type && move.item.location.type === location

/** The Classification token drawn from the bag, shown on the notebook before it goes to its space: it reveals its identity */
export const drawOf = (move: MoveItem, consequences: MaterialMove[]) =>
  consequences.find(
    (other): other is MoveItem =>
      isMoveItem(other) && isMove(other, MaterialType.Classification, LocationType.ClassificationDraw) && other.itemIndex === move.itemIndex
  )

const isPlacedClassification = (move: GainMove, { consequences }: GainContext) =>
  isMove(move, MaterialType.Classification, LocationType.ClassificationSpace) && drawOf(move, consequences) !== undefined

const fromSlot = (move: MoveItem, { rules }: GainContext) =>
  rules.material(MaterialType.Publication).getItem(move.itemIndex).location.type === LocationType.AdvancedPublicationSlot

/** The move of an action that brings each kind of gain */
export const gainMatches: Record<GainKind, (move: GainMove, context: GainContext) => boolean> = {
  [GainKind.Guide]: (move) => isMove(move, MaterialType.Guide, LocationType.GuideSpace),
  [GainKind.Compass]: (move) => isCreation(move, MaterialType.Compass, LocationType.SurveySpace),
  [GainKind.DarwinToken]: (move) => isMove(move, MaterialType.DarwinToken, LocationType.DarwinTokenSpace),
  [GainKind.DarwinWalk]: (move) => isMove(move, MaterialType.DarwinToken, LocationType.DarwinSpace),
  [GainKind.Envelope]: (move) => isCreation(move, MaterialType.Envelope, LocationType.EnvelopeSpace),
  [GainKind.Classification]: isPlacedClassification,
  [GainKind.ClassificationValidated]: (move, context) =>
    isMove(move, MaterialType.Classification, LocationType.ClassificationSpace) && !!move.location.rotation && !isPlacedClassification(move, context),
  [GainKind.Publication]: (move, context) => isMove(move, MaterialType.Publication, LocationType.PublicationSpace) && !fromSlot(move, context),
  [GainKind.AdvancedPublication]: (move, context) => isMove(move, MaterialType.Publication, LocationType.PublicationSpace) && fromSlot(move, context)
}

export const gainContext = (context: LogContext): GainContext => ({ rules: rulesOf(context.game), consequences: context.action.consequences })

const isGain = (move: MaterialMove, context: GainContext) => isGainMove(move) && getEnumValues(GainKind).some((kind) => gainMatches[kind](move, context))

/** The gains of an action are told together, on the first of them */
export const isFirstGain = (move: MaterialMove, context: LogContext) => {
  if (context.consequenceIndex === undefined) return false
  const gain = gainContext(context)
  return isGain(move, gain) && context.action.consequences.findIndex((other) => isGain(other, gain)) === context.consequenceIndex
}
