import { MoveComponentContext } from '@gamepark/react-game'
import { MaterialGame, MaterialMove } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'

export type LogContext = MoveComponentContext<MaterialMove, PlayerColor, MaterialGame>

/** The state of the game when the move is told: before it is played */
export const rulesOf = (game: MaterialGame) => new SurLesTracesDeDarwinRules(game)

/** The piles of the England board (Correspondances), where a correspondence takes its tile */
export const englandPiles: LocationType[] = [LocationType.EnglandCharacterPile, LocationType.EnglandAnimalPile]
