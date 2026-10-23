import { AnimalClass, Ecosystem } from './Tile'

/**
 * The 16 chapters of On the Origin of Species (rulebook p. 12). 28 Theory tiles: two copies of each chapter,
 * except the four quarters (IX to XII), printed once.
 */
export enum Theory {
  VariationUnderDomestication = 1,
  VariationUnderNature,
  StruggleForExistence,
  NaturalSelection,
  LawsOfVariation,
  DifficultiesOnTheory,
  MiscellaneousObjections,
  Instinct,
  Hybridism,
  ImperfectionOfTheGeologicalRecord,
  GeologicalSuccession,
  GeographicalDistribution,
  MutualAffinities,
  MorphologyAndEmbryology,
  Recapitulation,
  Conclusion
}

export enum TheoryScoring {
  AnimalClass = 1,
  Ecosystem,
  Quarter,
  Theory,
  GuideIcon,
  Publication,
  Emblematic
}

/** The quarters of the notebook, rows Bird & Mammal on top, columns America & Africa on the left */
export enum Quarter {
  TopLeft = 1,
  TopRight,
  BottomLeft,
  BottomRight
}

/**
 * - copies: number of tiles of this chapter in the box
 * - vp: VP per counted element
 * - Class, Ecosystem and Quarter count every animal studied, covered ones included;
 *   GuideIcon and Emblematic count the visible tiles only.
 */
export type TheoryDescriptor = {
  copies: number
  vp: number
  scoring: TheoryScoring
  animalClass?: AnimalClass
  ecosystem?: Ecosystem
  quarter?: Quarter
}

export const TheoryDescriptions: Record<Theory, TheoryDescriptor> = {
  [Theory.VariationUnderDomestication]: { copies: 2, vp: 1, scoring: TheoryScoring.AnimalClass, animalClass: AnimalClass.Bird },
  [Theory.VariationUnderNature]: { copies: 2, vp: 1, scoring: TheoryScoring.AnimalClass, animalClass: AnimalClass.Mammal },
  [Theory.StruggleForExistence]: { copies: 2, vp: 1, scoring: TheoryScoring.AnimalClass, animalClass: AnimalClass.Reptile },
  [Theory.NaturalSelection]: { copies: 2, vp: 1, scoring: TheoryScoring.AnimalClass, animalClass: AnimalClass.Arthropod },
  [Theory.LawsOfVariation]: { copies: 2, vp: 1, scoring: TheoryScoring.Ecosystem, ecosystem: Ecosystem.America },
  [Theory.DifficultiesOnTheory]: { copies: 2, vp: 1, scoring: TheoryScoring.Ecosystem, ecosystem: Ecosystem.Africa },
  [Theory.MiscellaneousObjections]: { copies: 2, vp: 1, scoring: TheoryScoring.Ecosystem, ecosystem: Ecosystem.Asia },
  [Theory.Instinct]: { copies: 2, vp: 1, scoring: TheoryScoring.Ecosystem, ecosystem: Ecosystem.Oceania },
  [Theory.Hybridism]: { copies: 1, vp: 1, scoring: TheoryScoring.Quarter, quarter: Quarter.TopLeft },
  [Theory.ImperfectionOfTheGeologicalRecord]: { copies: 1, vp: 1, scoring: TheoryScoring.Quarter, quarter: Quarter.TopRight },
  [Theory.GeologicalSuccession]: { copies: 1, vp: 1, scoring: TheoryScoring.Quarter, quarter: Quarter.BottomLeft },
  [Theory.GeographicalDistribution]: { copies: 1, vp: 1, scoring: TheoryScoring.Quarter, quarter: Quarter.BottomRight },
  [Theory.MutualAffinities]: { copies: 2, vp: 1, scoring: TheoryScoring.Theory },
  [Theory.MorphologyAndEmbryology]: { copies: 2, vp: 2, scoring: TheoryScoring.GuideIcon },
  [Theory.Recapitulation]: { copies: 2, vp: 2, scoring: TheoryScoring.Publication },
  [Theory.Conclusion]: { copies: 2, vp: 1, scoring: TheoryScoring.Emblematic }
}
