import { MaterialGame, MaterialRulesPart, XYCoordinates } from '@gamepark/rules-api'
import { LocationType } from '../../material/LocationType'
import { MaterialType } from '../../material/MaterialType'
import { PlayerColor } from '../../PlayerColor'

/** The 12 spaces of the Beagle around the 3×3 grid, clockwise from the top-left one */
export const BEAGLE_SPACES = 12
/** The Beagle starts above the middle column (rulebook p. 4) */
export const BEAGLE_START = 1

/**
 * The 3 grid spaces (x = column, y = row) facing a Beagle space, the nearest first.
 * Spaces 0-2 are above the columns, 3-5 right of the rows, 6-8 below the columns (right to left), 9-11 left of the rows (bottom to top).
 */
export function getFacingSpaces(beagle: number): XYCoordinates[] {
  const k = beagle % 3
  switch (Math.floor(beagle / 3)) {
    case 0:
      return [0, 1, 2].map((y) => ({ x: k, y }))
    case 1:
      return [2, 1, 0].map((x) => ({ x, y: k }))
    case 2:
      return [2, 1, 0].map((y) => ({ x: 2 - k, y }))
    default:
      return [0, 1, 2].map((x) => ({ x, y: 2 - k }))
  }
}

export class JourneyHelper extends MaterialRulesPart<PlayerColor, MaterialType, LocationType> {
  constructor(game: MaterialGame<PlayerColor, MaterialType, LocationType>) {
    super(game)
  }

  get beagle() {
    return this.material(MaterialType.Beagle)
  }

  get beagleSpace(): number {
    return this.beagle.getItem()!.location.x!
  }

  get facingSpaces() {
    return getFacingSpaces(this.beagleSpace)
  }

  /** The tiles facing the Beagle */
  get facingTiles() {
    const spaces = this.facingSpaces
    return this.material(MaterialType.Tile)
      .location(LocationType.JourneySpace)
      .filter((item) => spaces.some((space) => space.x === item.location.x && space.y === item.location.y))
  }

  /** Distance (1 to 3) between the Beagle and a grid space */
  getDistance(x: number, y: number) {
    return this.facingSpaces.findIndex((space) => space.x === x && space.y === y) + 1
  }

  get tileDeck() {
    return this.material(MaterialType.Tile).location(LocationType.TileDeck).deck()
  }
}
