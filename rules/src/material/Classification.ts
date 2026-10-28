import { AnimalClass, Ecosystem } from './Tile'

/**
 * The 17 Classification tokens of the Correspondances expansion (rules p. 4): one per space of the notebook, an
 * ecosystem (the colour) and an animal class (the silhouette), and one for the characters. Their back is worth 2 VP.
 * The value is the ecosystem then the class: 23 = Africa (2), Reptile (3).
 */
export enum Classification {
  AmericaBird = 11,
  AmericaMammal,
  AmericaReptile,
  AmericaArthropod,
  AfricaBird = 21,
  AfricaMammal,
  AfricaReptile,
  AfricaArthropod,
  AsiaBird = 31,
  AsiaMammal,
  AsiaReptile,
  AsiaArthropod,
  OceaniaBird = 41,
  OceaniaMammal,
  OceaniaReptile,
  OceaniaArthropod,
  Character = 50
}

export const CLASSIFICATION_VP = 2

export const isCharacterClassification = (classification: Classification) => classification === Classification.Character

export const classificationEcosystem = (classification: Classification): Ecosystem => Math.floor(classification / 10)

export const classificationClass = (classification: Classification): AnimalClass => classification % 10

/** The space of the notebook a Classification belongs to: x = ecosystem column, y = animal class row */
export const classificationSpace = (classification: Classification) => ({
  x: classificationEcosystem(classification) - 1,
  y: classificationClass(classification) - 1
})
