import {
  CompetitiveScore,
  hideItemId,
  MaterialGame,
  MaterialMove,
  PositiveSequenceStrategy,
  SecretMaterialRules,
  TimeLimit
} from '@gamepark/rules-api'
import { LocationType } from './material/LocationType'
import { MaterialType } from './material/MaterialType'
import { PlayerColor } from './PlayerColor'
import { BonusRule } from './rules/BonusRule'
import { CorrespondenceRule } from './rules/CorrespondenceRule'
import { DevelopTheoryRule } from './rules/DevelopTheoryRule'
import { EndTurnRule } from './rules/EndTurnRule'
import { hideItemIdFaceDown } from './rules/helpers/EnglandHelper'
import { ScoreHelper } from './rules/helpers/ScoreHelper'
import { ReturnTheoryRule } from './rules/ReturnTheoryRule'
import { RuleId } from './rules/RuleId'
import { StudyRule } from './rules/StudyRule'
import { SwapTheoryRule } from './rules/SwapTheoryRule'
import { VoyageRule } from './rules/VoyageRule'

/**
 * This class implements the rules of the board game.
 * It must follow Game Park "Rules" API so that the Game Park server can enforce the rules.
 */
export class SurLesTracesDeDarwinRules
  extends SecretMaterialRules<PlayerColor, MaterialType, LocationType>
  implements
    CompetitiveScore<MaterialGame<PlayerColor, MaterialType, LocationType>, MaterialMove<PlayerColor, MaterialType, LocationType>, PlayerColor>,
    TimeLimit<MaterialGame<PlayerColor, MaterialType, LocationType>, MaterialMove<PlayerColor, MaterialType, LocationType>, PlayerColor>
{
  rules = {
    [RuleId.Study]: StudyRule,
    [RuleId.DevelopTheory]: DevelopTheoryRule,
    [RuleId.ReturnTheory]: ReturnTheoryRule,
    [RuleId.Voyage]: VoyageRule,
    [RuleId.Bonus]: BonusRule,
    [RuleId.SwapTheory]: SwapTheoryRule,
    [RuleId.Correspondence]: CorrespondenceRule,
    [RuleId.EndTurn]: EndTurnRule
  }

  hidingStrategies = {
    [MaterialType.Tile]: {
      [LocationType.TileDeck]: hideItemId,
      [LocationType.EnglandCharacterPile]: hideItemIdFaceDown,
      [LocationType.EnglandAnimalPile]: hideItemIdFaceDown
    },
    [MaterialType.Theory]: { [LocationType.TheoryDeck]: hideItemId },
    [MaterialType.Classification]: { [LocationType.ClassificationBag]: hideItemId }
  }

  locationsStrategies = {
    [MaterialType.Tile]: {
      [LocationType.TileDeck]: new PositiveSequenceStrategy(),
      [LocationType.CharacterSpace]: new PositiveSequenceStrategy(),
      [LocationType.EnglandCharacterPile]: new PositiveSequenceStrategy(),
      [LocationType.EnglandAnimalPile]: new PositiveSequenceStrategy()
    },
    [MaterialType.Theory]: {
      [LocationType.TheoryDeck]: new PositiveSequenceStrategy(),
      [LocationType.TheorySpace]: new PositiveSequenceStrategy()
    },
    [MaterialType.Guide]: { [LocationType.GuideSpace]: new PositiveSequenceStrategy() },
    [MaterialType.Publication]: { [LocationType.PublicationSpace]: new PositiveSequenceStrategy() },
    [MaterialType.AdvancedPublication]: { [LocationType.PublicationSpace]: new PositiveSequenceStrategy() },
    [MaterialType.Classification]: { [LocationType.ClassificationBag]: new PositiveSequenceStrategy() }
  }

  getScore(player: PlayerColor) {
    return new ScoreHelper(this.game, player).score
  }

  /** Rulebook p. 11: the most VP in the Theory category wins a tie */
  getTieBreaker(tieBreaker: number, player: PlayerColor) {
    if (tieBreaker === 1) return new ScoreHelper(this.game, player).theoriesScore
    return
  }

  /** About 30 minutes for 12 turns each (box): 45 s more on each turn */
  giveTime(): number {
    return 45
  }
}
