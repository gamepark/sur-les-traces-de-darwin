import { getEnumValues } from '@gamepark/rules-api'
import { describe, expect, it } from 'vitest'
import { Theory, TheoryDescriptions } from '../material/Theory'
import { AnimalClass, Ecosystem, isCharacter, Tile, TileDescriptions } from '../material/Tile'

const animals = getEnumValues(Tile).filter((tile) => !isCharacter(tile))

describe('Tiles', () => {
  it('64 animals and 5 characters', () => {
    expect(animals).toHaveLength(64)
    expect(getEnumValues(Tile).filter(isCharacter)).toHaveLength(5)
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
    for (const tile of getEnumValues(Tile).filter(isCharacter)) {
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
