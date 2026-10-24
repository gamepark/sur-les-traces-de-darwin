import { LogDescription, MoveComponentContext, MovePlayedLogDescription, SetupLogDescription } from '@gamepark/react-game'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { RuleId } from '@gamepark/sur-les-traces-de-darwin/rules/RuleId'
import { isEndGame, isMoveItemType, isMoveItemTypeAtOnce, isStartPlayerTurn, MaterialGame, MaterialMove } from '@gamepark/rules-api'
import {
  EndOfVoyageLog,
  FirstStopLog,
  GainsLog,
  InspirationLog,
  ProbeLog,
  ReturnTheoryLog,
  SailLog,
  StopLog,
  StudyLog,
  TheoryLog,
  VoyageLog
} from './DarwinLogComponents'
import { isGain } from './logHelpers'
import { actionCss, gainsCss, routeCss, seaCss, stopCss } from './logs.css'

type LogContext = MoveComponentContext<MaterialMove, PlayerColor, MaterialGame>

const stop = [routeCss, stopCss]
const action = [routeCss, actionCss]
const sea = [routeCss, seaCss]

/**
 * The journal as the voyage of the Beagle (validated mockup « Frise du voyage »): each turn is a stop pinned with the
 * avatar of the naturalist, then their actions with the piece they are about (the Guide used, the animal studied or the
 * character, the Theory developed or returned), what the action brings on one line, and the Beagle sailing to the next
 * stop. The names of the tiles and Theories open their help.
 */
export class DarwinLogs implements LogDescription<MaterialMove, PlayerColor, MaterialGame> {
  getSetupLogDescriptions(): SetupLogDescription<MaterialGame>[] {
    return [{ Component: FirstStopLog, css: stop }]
  }

  getMovePlayedLogDescription(move: MaterialMove, context: LogContext): MovePlayedLogDescription | undefined {
    const rule = context.game.rule?.id as RuleId | undefined

    if (isStartPlayerTurn(move) && move.id === RuleId.Study) return { Component: StopLog, css: stop }
    if (isMoveItemType(MaterialType.Tile)(move)) {
      if (move.location.type === LocationType.AnimalSpace) return { Component: StudyLog, css: action }
      if (move.location.type === LocationType.CharacterSpace) return { Component: InspirationLog, css: action }
      return
    }
    if (isMoveItemTypeAtOnce(MaterialType.Tile)(move) && move.location.type === LocationType.TileDeck) return { Component: ProbeLog, css: action }
    if (isMoveItemType(MaterialType.Beagle)(move)) {
      return rule === RuleId.Voyage ? { Component: VoyageLog, css: sea } : { Component: SailLog, css: action }
    }
    // The gains of an action are told together, on the first of them
    if (isGain(move)) return isFirstGain(context) ? { Component: GainsLog, css: [routeCss, gainsCss] } : undefined
    if (isMoveItemType(MaterialType.Theory)(move)) {
      if (move.location.type === LocationType.TheorySpace) return { Component: TheoryLog, css: action }
      if (rule === RuleId.ReturnTheory) return { Component: ReturnTheoryLog, css: action }
      return
    }
    if (isEndGame(move)) return { Component: EndOfVoyageLog, css: sea }
    return
  }
}

const isFirstGain = ({ action, consequenceIndex }: LogContext) =>
  consequenceIndex !== undefined && action.consequences.findIndex(isGain) === consequenceIndex
