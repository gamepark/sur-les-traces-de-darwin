import { faBug } from '@fortawesome/free-solid-svg-icons/faBug'
import { faDove } from '@fortawesome/free-solid-svg-icons/faDove'
import { faDragon } from '@fortawesome/free-solid-svg-icons/faDragon'
import { faEarthAfrica } from '@fortawesome/free-solid-svg-icons/faEarthAfrica'
import { faEarthAmericas } from '@fortawesome/free-solid-svg-icons/faEarthAmericas'
import { faEarthAsia } from '@fortawesome/free-solid-svg-icons/faEarthAsia'
import { faEarthOceania } from '@fortawesome/free-solid-svg-icons/faEarthOceania'
import { faPaw } from '@fortawesome/free-solid-svg-icons/faPaw'
import { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { Theory } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import { AnimalClass, Ecosystem } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { TFunction } from 'i18next'

export const ecosystemIcons: Record<Ecosystem, IconDefinition> = {
  [Ecosystem.America]: faEarthAmericas,
  [Ecosystem.Africa]: faEarthAfrica,
  [Ecosystem.Asia]: faEarthAsia,
  [Ecosystem.Oceania]: faEarthOceania
}

export const classIcons: Record<AnimalClass, IconDefinition> = {
  [AnimalClass.Bird]: faDove,
  [AnimalClass.Mammal]: faPaw,
  [AnimalClass.Reptile]: faDragon,
  [AnimalClass.Arthropod]: faBug
}

const ecosystemNames: Record<Ecosystem, string> = {
  [Ecosystem.America]: 'America',
  [Ecosystem.Africa]: 'Africa',
  [Ecosystem.Asia]: 'Asia',
  [Ecosystem.Oceania]: 'Oceania'
}

const classNames: Record<AnimalClass, string> = {
  [AnimalClass.Bird]: 'Bird',
  [AnimalClass.Mammal]: 'Mammal',
  [AnimalClass.Reptile]: 'Reptile',
  [AnimalClass.Arthropod]: 'Arthropod'
}

export const ecosystemName = (t: TFunction, ecosystem: Ecosystem) => t(`ecosystem.${ecosystem}`, ecosystemNames[ecosystem])
export const className = (t: TFunction, animalClass: AnimalClass) => t(`class.${animalClass}`, classNames[animalClass])

/** The chapters of On the Origin of Species printed on the Theory tiles (rulebook p. 12) */
const theoryTitles: Record<Theory, string> = {
  [Theory.VariationUnderDomestication]: 'Variation under domestication',
  [Theory.VariationUnderNature]: 'Variation under nature',
  [Theory.StruggleForExistence]: 'Struggle for existence',
  [Theory.NaturalSelection]: 'Natural selection',
  [Theory.LawsOfVariation]: 'Laws of variation',
  [Theory.DifficultiesOnTheory]: 'Difficulties on theory',
  [Theory.MiscellaneousObjections]: 'Miscellaneous objections to the theory of natural selection',
  [Theory.Instinct]: 'Instinct',
  [Theory.Hybridism]: 'Hybridism',
  [Theory.ImperfectionOfTheGeologicalRecord]: 'On the imperfection of the geological record',
  [Theory.GeologicalSuccession]: 'On the geological succession of organic beings',
  [Theory.GeographicalDistribution]: 'Geographical distribution',
  [Theory.MutualAffinities]: 'Mutual affinities of organic beings',
  [Theory.MorphologyAndEmbryology]: 'Morphology and embryology',
  [Theory.Recapitulation]: 'Recapitulation',
  [Theory.Conclusion]: 'Conclusion'
}

const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI']

export const theoryChapter = (t: TFunction, theory: Theory) => t('theory.chapter', { defaultValue: 'Chapter {number}', number: roman[theory - 1] })
export const theoryTitle = (t: TFunction, theory: Theory) => t(`theory.${theory}.name`, theoryTitles[theory])
