import { getEnumValues } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Theory, TheoryDescriptions } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import { AnimalClass, Ecosystem, isCharacter, Tile, TileDescriptions } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { THEORY_DISPLAY_SIZE, TheoryPile } from '@gamepark/sur-les-traces-de-darwin/rules/DevelopTheoryRule'
import { SurLesTracesDeDarwinSetup, TILES_PER_PLAYER } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinSetup'
import { shuffle } from 'es-toolkit/compat'

export const me = PlayerColor.Blue
export const opponent = PlayerColor.Green

/**
 * The scenario of my 4 first turns, on the Journey board (x = column, y = row; the Beagle starts on space 1, above the
 * middle column):
 * 1. I study the Koala (1,0), distance 1: the Beagle goes to space 2; Conrad Martens, on top of the draw pile, fills (1,0).
 *    The opponent studies the Bengal Tiger (2,1), distance 2: the Beagle goes to space 4, right of the middle row.
 * 2. I study the Lion (0,1), distance 3: the Beagle goes to space 7, below the middle column.
 *    The opponent studies the tile (1,2), distance 1: the Beagle goes to space 8, below the left column.
 * 3. I sail one space forward with my Guide (space 9, left of the bottom row), then study the Red Kangaroo (2,2),
 *    distance 3, over the Koala; I develop the Theory of the Mammals. The Beagle goes to space 0, above the left column.
 *    The opponent studies the tile (0,0), distance 1: the Beagle goes to space 1, above the middle column.
 * 4. I take inspiration from Conrad Martens (1,0), distance 1.
 */
export const scenarioBoard: [Tile, number, number][] = [
  [Tile.Koala, 1, 0],
  [Tile.Lion, 0, 1],
  [Tile.BengalTiger, 2, 1],
  [Tile.RedKangaroo, 2, 2]
]

/** The tiles the opponent studies at their turns 2 and 3 */
export const OPPONENT_SECOND = { x: 1, y: 2 }
export const OPPONENT_THIRD = { x: 0, y: 0 }

/** My first Theory, and the one I take on display */
export const MY_THEORY = Theory.Instinct
export const DISPLAYED_THEORY = Theory.VariationUnderNature
const DISPLAYED_SLOT = 1

/**
 * An animal the opponent can study at their turns 2 and 3 without anything to choose nor to take from me: not a Mammal
 * of Asia (it would cover the Bengal Tiger, and a Theory would be developed), not emblematic (the Darwin token would
 * come back), not of the ecosystem and class of the other one (the second would cover the first).
 */
const isQuietFor = (tile: Tile, other?: Tile) => {
  if (isCharacter(tile)) return false
  const { ecosystem, animalClass, emblematic } = TileDescriptions[tile]
  if (emblematic || (ecosystem === Ecosystem.Asia && animalClass === AnimalClass.Mammal)) return false
  return other === undefined || ecosystem !== TileDescriptions[other].ecosystem || animalClass !== TileDescriptions[other].animalClass
}

/**
 * Everything is random but what the scenario needs: the 4 animals, the 2 tiles of the opponent and a character (not
 * Conrad Martens) in the middle of the Journey board, Conrad Martens on top of the draw pile, my Theory and one on display. 2 naturalists, without the Correspondances.
 */
export class TutorialSetup extends SurLesTracesDeDarwinSetup {
  setupTiles(available: Tile[]) {
    const scenario = [...scenarioBoard.map(([tile]) => tile), Tile.ConradMartens]
    const others = shuffle(available.filter((tile) => !scenario.includes(tile)))
    const second = others.find((tile) => isQuietFor(tile))!
    const third = others.find((tile) => tile !== second && isQuietFor(tile, second))!
    // The Journey board shows "animals and characters": a character in the middle, among the 3 tiles facing the Beagle
    const character = others.find(isCharacter)!
    const [x0, x2, ...rest] = others.filter((tile) => tile !== second && tile !== third && tile !== character)
    const board: [Tile, number, number][] = [
      ...scenarioBoard,
      [second, OPPONENT_SECOND.x, OPPONENT_SECOND.y],
      [third, OPPONENT_THIRD.x, OPPONENT_THIRD.y],
      [x0, 2, 0],
      [character, 1, 1],
      [x2, 0, 2]
    ]
    this.material(MaterialType.Tile).createItems(board.map(([id, x, y]) => ({ id, location: { type: LocationType.JourneySpace, x, y } })))
    // The last tile created is on top of the draw pile
    const deck = [...rest.slice(0, TILES_PER_PLAYER * this.players.length - 1), Tile.ConradMartens]
    this.material(MaterialType.Tile).createItems(deck.map((id) => ({ id, location: { type: LocationType.TileDeck } })))
  }

  /** As in the box (see SurLesTracesDeDarwinSetup), but my Theory and the one on display of the scenario are chosen */
  setupTheories() {
    this.material(MaterialType.Theory).createItems(
      getEnumValues(Theory).flatMap((id) =>
        Array.from({ length: TheoryDescriptions[id].copies }, () => ({ id, location: { type: LocationType.TheoryDeck, id: TheoryPile.First } }))
      )
    )
    this.material(MaterialType.Theory).shuffle()
    this.theoryDeck.id(MY_THEORY).limit(1).moveItem({ type: LocationType.TheorySpace, player: me })
    this.theoryDeck.deck().dealOne({ type: LocationType.TheorySpace, player: opponent })
    for (let x = 0; x < THEORY_DISPLAY_SIZE; x++) {
      if (x === DISPLAYED_SLOT) this.theoryDeck.id(DISPLAYED_THEORY).limit(1).moveItem({ type: LocationType.TheoryDisplay, x })
      // The other copy stays out of the display: a single Theory to take there
      else this.theoryDeck.id<Theory>((id) => id !== DISPLAYED_THEORY).deck().dealOne({ type: LocationType.TheoryDisplay, x })
    }
    this.theoryDeck.deck().deal({ type: LocationType.TheoryDeck, id: TheoryPile.Second }, Math.floor(this.theoryDeck.length / 2))
  }

  /** Read again at each use: a Material keeps the items it was built with */
  private get theoryDeck() {
    return this.material(MaterialType.Theory).location(LocationType.TheoryDeck)
  }
}
