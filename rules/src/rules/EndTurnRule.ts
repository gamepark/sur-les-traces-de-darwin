import { PlayerTurnRule } from '@gamepark/rules-api'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { PlayerColor } from '../PlayerColor'
import { EnglandHelper } from './helpers/EnglandHelper'
import { JourneyHelper } from './helpers/JourneyHelper'
import { Memory } from './Memory'
import { RuleId } from './RuleId'

/**
 * The tiles left face down on top of the piles of England are turned face up, then the next naturalist plays. The game
 * ends when the last tile of the draw pile was placed on the board (rulebook p. 11)
 */
export class EndTurnRule extends PlayerTurnRule<PlayerColor, MaterialType, LocationType> {
  onRuleStart() {
    this.forget(Memory.CorrespondenceSent)
    const reveal = new EnglandHelper(this.game).revealTops()
    if (new JourneyHelper(this.game).tileDeck.length === 0) return [...reveal, this.endGame()]
    return [...reveal, this.startPlayerTurn(RuleId.Study, this.nextPlayer)]
  }
}
