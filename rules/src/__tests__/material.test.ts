import { getEnumValues } from '@gamepark/rules-api'
import { describe, expect, it } from 'vitest'
import { Theory, TheoryDescriptions } from '../material/Theory'
import { AdvancedPublication, AdvancedPublicationDescriptions } from '../material/AdvancedPublication'
import { Classification, classificationClass, classificationEcosystem } from '../material/Classification'
import { AnimalClass, Ecosystem, expansionTiles, isCharacter, isExpansionTile, Tile, TileDescriptions } from '../material/Tile'

const baseTiles = getEnumValues(Tile).filter((tile) => !isExpansionTile(tile))
const animals = baseTiles.filter((tile) => !isCharacter(tile))

describe('Tiles', () => {
  it('64 animals and 5 characters', () => {
    expect(animals).toHaveLength(64)
    expect(baseTiles.filter(isCharacter)).toHaveLength(5)
  })

  it('4 animals per ecosystem and class', () => {
    for (const ecosystem of getEnumValues(Ecosystem)) {
      for (const animalClass of getEnumValues(AnimalClass)) {
        expect(animals.filter((tile) => TileDescriptions[tile].ecosystem === ecosystem && TileDescriptions[tile].animalClass === animalClass)).toHaveLength(4)
      }
    }
  })

  it('the printed bonuses: 30 discoveries, 16 Charts, 12 Surveys, 6 Guides, 3 Emblematic animals per ecosystem', () => {
    const tiles = animals.map((tile) => TileDescriptions[tile])
    expect(tiles.filter((tile) => tile.discovery)).toHaveLength(30)
    expect(tiles.filter((tile) => tile.chart)).toHaveLength(16)
    expect(tiles.filter((tile) => tile.survey)).toHaveLength(12)
    expect(tiles.filter((tile) => tile.guides)).toHaveLength(6)
    for (const ecosystem of getEnumValues(Ecosystem)) {
      expect(tiles.filter((tile) => tile.ecosystem === ecosystem && tile.emblematic)).toHaveLength(3)
    }
  })

  it('every character hires at least a Guide', () => {
    for (const tile of baseTiles.filter(isCharacter)) {
      expect(TileDescriptions[tile].guides).toBeGreaterThanOrEqual(1)
    }
  })
})

describe('Theories', () => {
  it('28 tiles over 16 chapters', () => {
    expect(getEnumValues(Theory)).toHaveLength(16)
    expect(getEnumValues(Theory).reduce((sum, theory) => sum + TheoryDescriptions[theory].copies, 0)).toBe(28)
  })
})

describe('Correspondances expansion', () => {
  const newAnimals = expansionTiles.filter((tile) => !isCharacter(tile))

  it('16 animals, one per ecosystem and class, and 5 characters', () => {
    expect(newAnimals).toHaveLength(16)
    expect(expansionTiles.filter(isCharacter)).toHaveLength(5)
    for (const ecosystem of getEnumValues(Ecosystem)) {
      for (const animalClass of getEnumValues(AnimalClass)) {
        expect(newAnimals.filter((tile) => TileDescriptions[tile].ecosystem === ecosystem && TileDescriptions[tile].animalClass === animalClass)).toHaveLength(1)
      }
    }
  })

  it('the printed bonuses: 4 Correspondences, 4 Classifications, 4 Surveys, 4 crowns', () => {
    const tiles = newAnimals.map((tile) => TileDescriptions[tile])
    expect(tiles.filter((tile) => tile.correspondence)).toHaveLength(4)
    expect(tiles.filter((tile) => tile.classification)).toHaveLength(4)
    expect(tiles.filter((tile) => tile.survey)).toHaveLength(4)
    expect(tiles.filter((tile) => tile.emblematic)).toHaveLength(4)
  })

  it('17 Classifications: one per space of the notebook, one for the characters', () => {
    const classifications = getEnumValues(Classification)
    expect(classifications).toHaveLength(17)
    const spaces = classifications.filter((c) => c !== Classification.Character).map((c) => `${classificationEcosystem(c)}-${classificationClass(c)}`)
    expect(new Set(spaces).size).toBe(16)
  })

  it('9 advanced Publications, worth 1 to 7 VP', () => {
    expect(getEnumValues(AdvancedPublication)).toHaveLength(9)
    for (const publication of getEnumValues(AdvancedPublication)) {
      expect(AdvancedPublicationDescriptions[publication].vp).toBeGreaterThanOrEqual(1)
      expect(AdvancedPublicationDescriptions[publication].vp).toBeLessThanOrEqual(7)
    }
  })
})
