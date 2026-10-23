import { LogDescription, MoveComponentContext, MovePlayedLogDescription } from '@gamepark/react-game'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { RuleId } from '@gamepark/sur-les-traces-de-darwin/rules/RuleId'
import { isEndGame, isMoveItemType, isMoveItemTypeAtOnce, MaterialGame, MaterialMove } from '@gamepark/rules-api'
import {
  CompassLog,
  DarwinTokenLog,
  EndOfVoyageLog,
  GuideLog,
  InspirationLog,
  ProbeLog,
  PublicationLog,
  ReturnTheoryLog,
  SailLog,
  StudyLog,
  TheoryLog,
  VoyageLog
} from './DarwinLogComponents'

/**
 * The journal of the voyage: one line per action of a naturalist, with their avatar (the Guide used, the animal studied
 * or the character, the Theory developed or returned), then under it what the action brings (Guides, Compass, Darwin
 * token, Publications) and how far the Beagle sails. The names of the tiles and Theories open their help.
 */
export class DarwinLogs implements LogDescription<MaterialMove, PlayerColor, MaterialGame> {
  getMovePlayedLogDescription(move: MaterialMove, context: MoveComponentContext<MaterialMove, PlayerColor, MaterialGame>): MovePlayedLogDescription | undefined {
    const rule = context.game.rule?.id as RuleId | undefined
    const player = context.game.rule?.player as PlayerColor | undefined
    const consequence = { depth: 1 }

    if (isMoveItemType(MaterialType.Tile)(move)) {
      if (move.location.type === LocationType.AnimalSpace) return { Component: StudyLog, player }
      if (move.location.type === LocationType.CharacterSpace) return { Component: InspirationLog, player }
      return
    }
    if (isMoveItemTypeAtOnce(MaterialType.Tile)(move) && move.location.type === LocationType.TileDeck) return { Component: ProbeLog, player }
    if (isMoveItemType(MaterialType.Beagle)(move)) {
      return rule === RuleId.Voyage ? { Component: VoyageLog, ...consequence } : { Component: SailLog, player }
    }
    if (isMoveItemType(MaterialType.Guide)(move) && move.location.type === LocationType.GuideSpace) return { Component: GuideLog, ...consequence }
    if (isMoveItemType(MaterialType.Compass)(move) && move.location.type === LocationType.SurveySpace) return { Component: CompassLog, ...consequence }
    if (isMoveItemType(MaterialType.Publication)(move) && move.location.type === LocationType.PublicationSpace) return { Component: PublicationLog, ...consequence }
    if (isMoveItemType(MaterialType.DarwinToken)(move)) return { Component: DarwinTokenLog, ...consequence }
    if (isMoveItemType(MaterialType.Theory)(move)) {
      if (move.location.type === LocationType.TheorySpace) return { Component: TheoryLog, player }
      if (rule === RuleId.ReturnTheory) return { Component: ReturnTheoryLog, player }
      return
    }
    if (isEndGame(move)) return { Component: EndOfVoyageLog }
    return
  }
}
