export enum LocationType {
  // Journey board
  JourneyBoard = 1,
  TileDeck,
  JourneySpace,
  BeagleSpace,
  TheoryDeck,
  TheoryDisplay,
  GuideSupply,
  CompassSupply,
  PublicationSupply,
  // Naturalist's notebook
  Notebook,
  AnimalSpace,
  CharacterSpace,
  TheorySpace,
  PublicationSpace,
  GuideSpace,
  SurveySpace,
  DarwinTokenSpace,
  NotebookReminder,
  PublicationCount,
  TheoryDeckCount,
  /** How many animals were studied on a space of a notebook (x, y), from 2 on: the tiles under the top one are hidden */
  StackCount,
  /** The band above a notebook (player), with the score of its naturalist: only for the tutorial to show it */
  NotebookBand,
  // Correspondances expansion: England board
  EnglandBoard,
  /** The 2 face-up piles of Characters (id 1 and 2) */
  EnglandCharacterPile,
  /** The 2 face-up piles of Animals (id 1 and 2) */
  EnglandAnimalPile,
  /** The 4 spaces of the Darwin token, clockwise from the starting space (x 0 to 3) */
  DarwinSpace,
  /** The 8 slots of the advanced Publications (x, see AdvancedPublication) */
  AdvancedPublicationSlot,
  EnvelopeSupply,
  ClassificationBag,
  // Correspondances expansion: naturalist's notebook
  EnvelopeSpace,
  /** How many Envelopes a naturalist has (player), from 2 on, on the pile of their notebook: a counter, nothing lies there */
  EnvelopeCount,
  /** On a space of the notebook (x, y), or on the characters for the Character token (no x) */
  ClassificationSpace,
  /** A Classification just drawn, shown before it goes to its space (its identity is revealed by this move) */
  ClassificationDraw
}
