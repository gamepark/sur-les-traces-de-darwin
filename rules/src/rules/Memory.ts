export enum Memory {
  /** The id of the Guide discarded this turn, to Sail or Probe (rulebook p. 9: a single one per turn) */
  GuideUsed = 1,
  /** Distance between the Beagle and the tile the naturalist took: the Beagle moves that many spaces (p. 8) */
  BeagleMoves,
  /** The Correspondances expansion is played */
  Correspondences,
  /** The immediate bonuses still to resolve (Bonus[]) */
  Bonuses,
  /** The rule to go on with once the bonuses are resolved */
  AfterBonuses,
  /** A correspondence was sent this turn (once per turn, rules p. 6) */
  CorrespondenceSent,
  /** Emma Darwin: the display slot of the Theory taken, where one of the naturalist's goes */
  SwapSlot,
  /** Emma Darwin: the Theory taken from the display, that cannot go back */
  SwapTaken
}
