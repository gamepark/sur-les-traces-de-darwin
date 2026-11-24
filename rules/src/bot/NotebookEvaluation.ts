import { MaterialGame } from '@gamepark/rules-api'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { Theory, TheoryDescriptions, TheoryScoring } from '../material/Theory'
import { TileDescriptions } from '../material/Tile'
import { PlayerColor } from '../PlayerColor'
import { EnglandHelper } from '../rules/helpers/EnglandHelper'
import { JourneyHelper } from '../rules/helpers/JourneyHelper'
import { MAX_COMPASSES, NOTEBOOK_SIZE } from '../rules/helpers/NotebookHelper'
import { PUBLICATION_VP, ScoreHelper } from '../rules/helpers/ScoreHelper'
import { CLASSIFICATION_VP } from '../material/Classification'

/**
 * How much of a Theory is still to come, per turn left: the share of the tiles of a turn that add to what it counts
 * (an animal of its class, ecosystem or quarter is one tile in 4; the Theories, the Guide icons, the Publications and the
 * emblematic animals come more seldom)
 */
const THEORY_GROWTH: Record<TheoryScoring, number> = {
  [TheoryScoring.AnimalClass]: 0.3,
  [TheoryScoring.Ecosystem]: 0.3,
  [TheoryScoring.Quarter]: 0.3,
  [TheoryScoring.Theory]: 0.08,
  [TheoryScoring.GuideIcon]: 0.12,
  [TheoryScoring.Publication]: 0.08,
  [TheoryScoring.Emblematic]: 0.15
}

/** A Theory the bot does not know, in its notebook */
const UNKNOWN_THEORY = 4
/** Compasses and Chart icons still to come, per turn left */
const COMPASS_GROWTH = 0.2
const CHART_GROWTH = 0.15
/** A Guide in hand: the freedom of a Sail or a Probe, in VP, as long as there are turns left to use it */
const GUIDE_VALUE = 1
/** Correspondances: an Envelope, a third of an animal of England */
const ENVELOPE_VALUE = 0.7
/** Correspondances: a Classification not flipped yet will often be */
const PENDING_CLASSIFICATION = 0.5
/** The chance to fill one more space of a row or a column in the turns left */
const FILL_CHANCE = 0.6

/**
 * The VP a naturalist can expect at the end of the game, from their notebook: the score as it stands (ScoreHelper), and
 * what it promises in the turns left (Theories that grow, rows and columns close to a Publication, Compasses and Chart
 * icons, Guides and Envelopes in hand). It reads the notebook of this naturalist only, so that a bot never plays to deny
 * a tile to another one; and nothing hidden, so that it can be computed on the view of the naturalist.
 */
export class NotebookEvaluation {
  private readonly score: ScoreHelper

  constructor(
    private readonly game: MaterialGame<PlayerColor, MaterialType, LocationType>,
    private readonly player: PlayerColor
  ) {
    this.score = new ScoreHelper(game, player)
  }

  /** My turns left: every turn brings a tile of the draw pile to the board, and the game ends when it is empty */
  get turnsLeft() {
    return Math.ceil(new JourneyHelper(this.game).tileDeck.length / this.game.players.length)
  }

  value() {
    const score = this.score
    return (
      score.discoveries +
      this.chart() +
      score.publicationsScore +
      this.publicationsToCome() +
      this.theories() +
      score.darwinToken +
      this.classifications() +
      this.inHand()
    )
  }

  /** Compasses × Chart icons, the ones to come included */
  private chart() {
    const turns = this.turnsLeft
    const compasses = this.score.compassCount
    const charts = this.score.visibleTileIds.filter((tile) => TileDescriptions[tile].chart).length
    const moreCompasses = Math.min(MAX_COMPASSES - compasses, turns * COMPASS_GROWTH)
    return (compasses + moreCompasses) * (charts + turns * CHART_GROWTH)
  }

  /** Each row and column not complete yet: 5 VP, by the chance to fill its empty spaces in the turns left */
  private publicationsToCome() {
    const turns = this.turnsLeft
    const lines = Array.from({ length: NOTEBOOK_SIZE }, (_, i) => i)
    const missing = [
      ...lines.map((y) => lines.filter((x) => this.score.countSpace(x, y) === 0).length),
      ...lines.map((x) => lines.filter((y) => this.score.countSpace(x, y) === 0).length)
    ]
    return missing
      .filter((empty) => empty > 0 && empty <= turns)
      .reduce((sum, empty) => sum + PUBLICATION_VP * Math.pow(FILL_CHANCE, empty) * Math.min(1, turns / (3 * empty)), 0)
  }

  /** What the Theories count now, and what they will count with the tiles to come */
  private theories() {
    const turns = this.turnsLeft
    return this.score.theories.getItems<Theory>().reduce((sum, item) => {
      // A Theory drawn in a game the bot imagines, unknown to it: an average one
      if (item.id === undefined) return sum + UNKNOWN_THEORY
      const { vp, scoring } = TheoryDescriptions[item.id]
      return sum + this.score.getTheoryScore(item.id) + vp * turns * THEORY_GROWTH[scoring]
    }, 0)
  }

  private classifications() {
    const pending = this.score.classifications.filter((item) => !item.location.rotation).length
    return this.score.classificationsScore + pending * CLASSIFICATION_VP * (this.turnsLeft > 0 ? PENDING_CLASSIFICATION : 0)
  }

  /** The Guides and the Envelopes, worth something while there are turns left to spend them */
  private inHand() {
    if (this.turnsLeft === 0) return 0
    const england = new EnglandHelper(this.game)
    const envelopes = england.isPlayed ? england.envelopeCount(this.player) : 0
    return this.score.guides.length * GUIDE_VALUE + envelopes * ENVELOPE_VALUE
  }
}
