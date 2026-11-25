export enum RuleId {
  Study = 1,
  DevelopTheory,
  ReturnTheory,
  Voyage,
  /** The queued immediate bonuses, one at a time */
  Bonus,
  /** Emma Darwin: swap a Theory with one on display */
  SwapTheory,
  /** Correspondances: after the Beagle sailed, the naturalist may still send a correspondence */
  Correspondence,
  /** Next naturalist, or end of the game */
  EndTurn,
  /** A Guide was discarded: Sail the Beagle one space forward or back, or Probe the facing tiles */
  Guide
}
