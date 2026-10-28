import { Bonus } from '../rules/Bonus'

/**
 * The 9 advanced Publication tokens of the Correspondances expansion (rules p. 7-8), named after their drawing. 8 of
 * them are placed at random on the England board, one for each animal class and each ecosystem.
 */
export enum AdvancedPublication {
  RedPanda = 1,
  ChileanFlamingo,
  CoconutCrab,
  AfricanFishEagle,
  TitanBeetle,
  CrocodileMonitor,
  SouthIslandTakahe,
  FrillNeckedLizard,
  TasmanianDevil
}

export type AdvancedPublicationDescriptor = { vp: number; bonuses: Bonus[] }

export const AdvancedPublicationDescriptions: Record<AdvancedPublication, AdvancedPublicationDescriptor> = {
  [AdvancedPublication.RedPanda]: { vp: 1, bonuses: [Bonus.Correspondence, Bonus.Correspondence] },
  [AdvancedPublication.ChileanFlamingo]: { vp: 4, bonuses: [Bonus.MoveDarwin] },
  [AdvancedPublication.CoconutCrab]: { vp: 5, bonuses: [Bonus.Classification] },
  [AdvancedPublication.AfricanFishEagle]: { vp: 2, bonuses: [Bonus.Theory] },
  [AdvancedPublication.TitanBeetle]: { vp: 6, bonuses: [Bonus.Guide] },
  [AdvancedPublication.CrocodileMonitor]: { vp: 5, bonuses: [Bonus.Correspondence] },
  [AdvancedPublication.SouthIslandTakahe]: { vp: 7, bonuses: [] },
  [AdvancedPublication.FrillNeckedLizard]: { vp: 4, bonuses: [Bonus.Survey] },
  [AdvancedPublication.TasmanianDevil]: { vp: 3, bonuses: [Bonus.Classification, Bonus.Classification] }
}

/** The 8 slots of the England board: the 4 animal classes (rows of the notebook) then the 4 ecosystems (columns) */
export const ADVANCED_PUBLICATION_SLOTS = 8

export const rowSlot = (y: number) => y

export const columnSlot = (x: number) => 4 + x
