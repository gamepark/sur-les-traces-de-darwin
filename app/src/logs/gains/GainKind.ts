/** What an action can bring to the naturalist, told together on one line of the journal, in this order */
export enum GainKind {
  Guide = 1,
  Compass,
  /** Base game: the naturalist takes the Darwin token */
  DarwinToken,
  /** Correspondances: the Darwin token walks one space on the map of England */
  DarwinWalk,
  Envelope,
  /** Correspondances: a Classification token drawn from the bag and placed on the notebook */
  Classification,
  /** Correspondances: a Classification token already on the notebook, validated by the tile placed on its space */
  ClassificationValidated,
  Publication,
  /** Correspondances: the first to complete a class or an ecosystem takes its advanced Publication */
  AdvancedPublication
}
