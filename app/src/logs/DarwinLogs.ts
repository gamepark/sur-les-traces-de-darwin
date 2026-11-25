import { LogDescription, MovePlayedLogDescription, SetupLogDescription } from '@gamepark/react-game'
import { isEndGame, isMoveItemType, isMoveItemTypeAtOnce, isStartPlayerTurn, MaterialGame, MaterialMove, MoveItem } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { RuleId } from '@gamepark/sur-les-traces-de-darwin/rules/RuleId'
import { ProbeLog, SailLog } from './entries/GuideLogs'
import { FirstStopLog, StopLog } from './entries/StopLogs'
import { ReturnTheoryLog, SwapTheoryLog, TheoryLog } from './entries/TheoryLogs'
import { CorrespondenceLog, InspirationLog, StudyLog } from './entries/TileLogs'
import { EndOfVoyageLog, VoyageLog } from './entries/VoyageLogs'
import { GainsLog } from './gains/Gains'
import { isFirstGain } from './gains/gainMatches'
import { englandPiles, LogContext, rulesOf } from './logHelpers'
import { actionCss, gainsCss, routeCss, seaCss, stopCss } from './logs.css'

const stop = [routeCss, stopCss]
const action = [routeCss, actionCss]
const sea = [routeCss, seaCss]

/**
 * The journal as the voyage of the Beagle (validated mockup « Frise du voyage »): each turn is a stop pinned with the
 * avatar of the naturalist, then their actions with the piece they are about (the Guide used, the animal studied or the
 * character, the correspondence sent, the Theory developed or swapped), all that the action brings on one line, and the
 * Beagle sailing to the next stop. The names of the tiles and Theories open their help.
 */
export class DarwinLogs implements LogDescription<MaterialMove, PlayerColor, MaterialGame> {
  getSetupLogDescriptions(): SetupLogDescription<MaterialGame>[] {
    return [{ Component: FirstStopLog, css: stop }]
  }

  getMovePlayedLogDescription(move: MaterialMove, context: LogContext): MovePlayedLogDescription | undefined {
    const rule = context.game.rule?.id as RuleId | undefined

    if (isStartPlayerTurn(move) && move.id === RuleId.Study) return { Component: StopLog, css: stop }
    if (isMoveItemType(MaterialType.Tile)(move)) return this.tileLog(move, context)
    if (isMoveItemTypeAtOnce(MaterialType.Tile)(move) && move.location.type === LocationType.TileDeck) return { Component: ProbeLog, css: action }
    if (isMoveItemType(MaterialType.Beagle)(move)) {
      return rule === RuleId.Voyage ? { Component: VoyageLog, css: sea } : { Component: SailLog, css: action }
    }
    if (isFirstGain(move, context)) return { Component: GainsLog, css: [routeCss, gainsCss] }
    if (isMoveItemType(MaterialType.Theory)(move)) return this.theoryLog(move, rule)
    if (isEndGame(move)) return { Component: EndOfVoyageLog, css: sea }
    return
  }

  /** A tile placed in the notebook: studied, or taken as a correspondence on the England board */
  tileLog(move: MoveItem, context: LogContext): MovePlayedLogDescription | undefined {
    if (move.location.type !== LocationType.AnimalSpace && move.location.type !== LocationType.CharacterSpace) return
    const from = rulesOf(context.game).material(MaterialType.Tile).getItem(move.itemIndex).location.type
    if (englandPiles.includes(from)) return { Component: CorrespondenceLog, css: action }
    return { Component: move.location.type === LocationType.AnimalSpace ? StudyLog : InspirationLog, css: action }
  }

  /** The Theory taken on display by Emma Darwin is told with the one given back, once the swap is over */
  theoryLog(move: MoveItem, rule?: RuleId): MovePlayedLogDescription | undefined {
    if (rule === RuleId.SwapTheory) return move.location.type === LocationType.TheoryDisplay ? { Component: SwapTheoryLog, css: action } : undefined
    if (move.location.type === LocationType.TheorySpace) return { Component: TheoryLog, css: action }
    if (rule === RuleId.ReturnTheory) return { Component: ReturnTheoryLog, css: action }
    return
  }
}
