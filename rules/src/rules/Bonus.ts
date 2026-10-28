/**
 * An immediate bonus waiting to be resolved, in order (Memory.Bonuses). The bonuses of a tile, of an advanced
 * Publication and of the spaces of the Darwin token are queued, then resolved one at a time by the Bonus rule: each one
 * is computed on the state left by the previous ones.
 */
export enum Bonus {
  /** Hire a Guide (max 2 owned) */
  Guide = 1,
  /** Survey: take a Compass token (max 5) */
  Survey,
  /** Take the Darwin token (base game crown) */
  DarwinToken,
  /** Write a Publication (5 VP), Alfred Wallace */
  Publication,
  /** Develop a Theory */
  Theory,
  /** Correspondances: take an Envelope token */
  Correspondence,
  /** Correspondances: draw a Classification token from the bag and place it on the notebook */
  Classification,
  /** Correspondances: move the Darwin token to the next space of the England board and take its bonus (crown) */
  MoveDarwin,
  /** Correspondances: swap a Theory with one on display (Emma Darwin) */
  SwapTheory
}
