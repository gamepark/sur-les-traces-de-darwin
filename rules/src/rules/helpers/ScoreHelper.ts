import { MaterialGame } from '@gamepark/rules-api'
import { AdvancedPublication, AdvancedPublicationDescriptions } from '../../material/AdvancedPublication'
import { CLASSIFICATION_VP } from '../../material/Classification'
import { Theory, TheoryDescriptions, TheoryScoring, Quarter } from '../../material/Theory'
import { TileDescriptions, Tile } from '../../material/Tile'
import { LocationType } from '../../material/LocationType'
import { MaterialType } from '../../material/MaterialType'
import { PlayerColor } from '../../PlayerColor'
import { NotebookHelper } from './NotebookHelper'

export const PUBLICATION_VP = 5
export const DARWIN_TOKEN_VP = 2

const isInQuarter = (quarter: Quarter, x: number, y: number) => {
  const left = x < 2
  const top = y < 2
  switch (quarter) {
    case Quarter.TopLeft:
      return top && left
    case Quarter.TopRight:
      return top && !left
    case Quarter.BottomLeft:
      return !top && left
    case Quarter.BottomRight:
      return !top && !left
  }
}

/** End of the game scoring, rulebook p. 11 */
export class ScoreHelper extends NotebookHelper {
  constructor(game: MaterialGame<PlayerColor, MaterialType, LocationType>, player: PlayerColor) {
    super(game, player)
  }

  /** VP of the visible discovered animals, and Robert McCormick's 4 */
  get discoveries() {
    return this.visibleTileIds.reduce((sum, tile) => sum + (TileDescriptions[tile].discovery ?? 0), 0)
  }

  /** Compasses × visible Chart icons */
  get chart() {
    return this.compassCount *this.visibleTileIds.filter((tile) => TileDescriptions[tile].chart).length
  }

  /** 5 VP a Publication, and the value of each advanced Publication (Correspondances rules p. 7) */
  get publicationsScore() {
    const advanced = this.advancedPublications.getItems<AdvancedPublication>().reduce((sum, item) => sum + AdvancedPublicationDescriptions[item.id].vp, 0)
    return this.publications.length * PUBLICATION_VP + advanced
  }

  /** The Publications of both kinds, counted by Chapter XV */
  get publicationCount() {
    return this.publications.length + this.advancedPublications.length
  }

  /** Correspondances rules p. 7: 2 VP for each Classification token validated */
  get classificationsScore() {
    return this.classifications.filter((item) => !!item.location.rotation).length * CLASSIFICATION_VP
  }

  get theoriesScore() {
    return this.theories.getItems<Theory>().reduce((sum, item) => sum + this.getTheoryScore(item.id), 0)
  }

  getTheoryScore(theory: Theory) {
    const { vp, scoring, animalClass, ecosystem, quarter } = TheoryDescriptions[theory]
    const animals = this.animals.getItems<Tile>()
    switch (scoring) {
      case TheoryScoring.AnimalClass:
        return vp * animals.filter((item) => TileDescriptions[item.id].animalClass === animalClass).length
      case TheoryScoring.Ecosystem:
        return vp * animals.filter((item) => TileDescriptions[item.id].ecosystem === ecosystem).length
      case TheoryScoring.Quarter:
        return vp * animals.filter((item) => isInQuarter(quarter!, item.location.x!, item.location.y!)).length
      case TheoryScoring.Theory:
        return vp * this.theories.length
      case TheoryScoring.GuideIcon:
        return vp * this.visibleGuideIcons
      case TheoryScoring.Publication:
        return vp * this.publicationCount
      case TheoryScoring.Emblematic:
        return vp * this.visibleTileIds.filter((tile) => TileDescriptions[tile].emblematic).length
    }
  }

  get darwinToken() {
    return this.hasDarwinToken ? DARWIN_TOKEN_VP : 0
  }

  get score() {
    return this.discoveries + this.chart + this.publicationsScore + this.theoriesScore + this.darwinToken + this.classificationsScore
  }
}
