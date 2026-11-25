import { RuleId } from '@gamepark/sur-les-traces-de-darwin/rules/RuleId'
import { ComponentType } from 'react'
import { BonusHeader, CorrespondenceHeader, DevelopTheoryHeader, GuideHeader, ReturnTheoryHeader, StudyHeader, SwapTheoryHeader, VoyageHeader } from './RuleHeaders'

export const Headers: Partial<Record<RuleId, ComponentType>> = {
  [RuleId.Study]: StudyHeader,
  [RuleId.DevelopTheory]: DevelopTheoryHeader,
  [RuleId.ReturnTheory]: ReturnTheoryHeader,
  [RuleId.Voyage]: VoyageHeader,
  [RuleId.Bonus]: BonusHeader,
  [RuleId.SwapTheory]: SwapTheoryHeader,
  [RuleId.Correspondence]: CorrespondenceHeader,
  [RuleId.EndTurn]: VoyageHeader,
  [RuleId.Guide]: GuideHeader
}
