import { RuleId } from '@gamepark/sur-les-traces-de-darwin/rules/RuleId'
import { ComponentType } from 'react'
import { DevelopTheoryHeader, ReturnTheoryHeader, StudyHeader, VoyageHeader } from './RuleHeaders'

export const Headers: Partial<Record<RuleId, ComponentType>> = {
  [RuleId.Study]: StudyHeader,
  [RuleId.DevelopTheory]: DevelopTheoryHeader,
  [RuleId.ReturnTheory]: ReturnTheoryHeader,
  [RuleId.Voyage]: VoyageHeader
}
