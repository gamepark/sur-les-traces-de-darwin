import { Location, MaterialGame, MaterialRulesPart } from '@gamepark/rules-api'
import { LocationType } from '../../material/LocationType'
import { isAdvancedPublication } from '../../material/AdvancedPublication'
import { MaterialType } from '../../material/MaterialType'
import { isCharacter, Tile, TileDescriptions } from '../../material/Tile'
import { PlayerColor } from '../../PlayerColor'

export const MAX_CHARACTERS = 3
export const MAX_GUIDES = 2
export const MAX_COMPASSES = 5
export const MAX_THEORIES = 6
/** Columns of the notebook: America, Africa, Asia, Oceania. Rows: Bird, Mammal, Reptile, Arthropod */
export const NOTEBOOK_SIZE = 4

export class NotebookHelper extends MaterialRulesPart<PlayerColor, MaterialType, LocationType> {
  constructor(
    game: MaterialGame<PlayerColor, MaterialType, LocationType>,
    readonly player: PlayerColor
  ) {
    super(game)
  }

  /** Every animal studied, covered ones included */
  get animals() {
    return this.material(MaterialType.Tile).location(LocationType.AnimalSpace).player(this.player)
  }

  get characters() {
    return this.material(MaterialType.Tile).location(LocationType.CharacterSpace).player(this.player)
  }

  /** The animal on top of each space, and the characters */
  get visibleTiles() {
    const animals = this.animals
    return this.material(MaterialType.Tile).player(this.player).filter(
      (item) =>
        item.location.type === LocationType.CharacterSpace ||
        (item.location.type === LocationType.AnimalSpace &&
          !animals.getItems().some((other) => other.location.x === item.location.x && other.location.y === item.location.y && other.location.z! > item.location.z!))
    )
  }

  get visibleTileIds(): Tile[] {
    return this.visibleTiles.getItems<Tile>().map((item) => item.id)
  }

  /** Where a tile goes in the notebook: a character on the characters, an animal on the space of its ecosystem and class */
  tileDestination(tile: Tile): Location<PlayerColor, LocationType> {
    if (isCharacter(tile)) return { type: LocationType.CharacterSpace, player: this.player }
    const { ecosystem, animalClass } = TileDescriptions[tile]
    const x = ecosystem! - 1
    const y = animalClass! - 1
    return { type: LocationType.AnimalSpace, player: this.player, x, y, z: this.countSpace(x, y) }
  }

  get canTakeCharacter() {
    return this.characters.length < MAX_CHARACTERS
  }

  countSpace(x: number, y: number) {
    return this.animals.filter((item) => item.location.x === x && item.location.y === y).length
  }

  get theories() {
    return this.material(MaterialType.Theory).location(LocationType.TheorySpace).player(this.player)
  }

  get guides() {
    return this.material(MaterialType.Guide).location(LocationType.GuideSpace).player(this.player)
  }

  get compasses() {
    return this.material(MaterialType.Compass).location(LocationType.SurveySpace).player(this.player)
  }

  /** Compass tokens are identical: they merge into a single item with a quantity */
  get compassCount() {
    return this.compasses.getQuantity()
  }

  /** The Publications written, advanced ones included */
  get publications() {
    return this.material(MaterialType.Publication).location(LocationType.PublicationSpace).player(this.player)
  }

  get advancedPublications() {
    return this.publications.id<number>(isAdvancedPublication)
  }

  get classifications() {
    return this.material(MaterialType.Classification).location(LocationType.ClassificationSpace).player(this.player)
  }

  get hasDarwinToken() {
    return this.material(MaterialType.DarwinToken).player(this.player).length > 0
  }

  isRowComplete(y: number) {
    return Array.from({ length: NOTEBOOK_SIZE }, (_, x) => x).every((x) => this.countSpace(x, y) > 0)
  }

  isColumnComplete(x: number) {
    return Array.from({ length: NOTEBOOK_SIZE }, (_, y) => y).every((y) => this.countSpace(x, y) > 0)
  }

  get visibleGuideIcons() {
    return this.visibleTileIds.reduce((sum, tile) => sum + (TileDescriptions[tile].guides ?? 0), 0)
  }
}
