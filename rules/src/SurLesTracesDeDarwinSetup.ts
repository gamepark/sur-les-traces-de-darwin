import { MaterialGameSetup } from '@gamepark/rules-api'
import { SurLesTracesDeDarwinOptions } from './SurLesTracesDeDarwinOptions'
import { SurLesTracesDeDarwinRules } from './SurLesTracesDeDarwinRules'
import { LocationType } from './material/LocationType'
import { MaterialType } from './material/MaterialType'
import { PlayerColor } from './PlayerColor'
import { RuleId } from './rules/RuleId'

/**
 * This class creates a new Game based on the game options
 */
export class SurLesTracesDeDarwinSetup extends MaterialGameSetup<PlayerColor, MaterialType, LocationType, SurLesTracesDeDarwinOptions> {
  Rules = SurLesTracesDeDarwinRules

  setupMaterial(_options: SurLesTracesDeDarwinOptions) {
    // TODO
  }

  start() {
    this.startPlayerTurn(RuleId.TheFirstStep, this.players[0])
  }
}
