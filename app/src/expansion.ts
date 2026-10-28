import { MaterialRules } from '@gamepark/rules-api'
import { Memory } from '@gamepark/sur-les-traces-de-darwin/rules/Memory'

/** The Correspondances expansion is played in this game */
export const isCorrespondences = (rules: Pick<MaterialRules, 'remind'>) => !!rules.remind(Memory.Correspondences)
