import { ClotheType, EyebrowType, EyeType, FacialHairType, MouthType, TopType } from '@gamepark/avataaars'
import ClotheColorName from '@gamepark/avataaars/dist/avatar/clothes/ClotheColorName'
import SkinColor from '@gamepark/avataaars/dist/avatar/SkinColor'
import { MaterialTutorial, TutorialStep } from '@gamepark/react-game'
import { isCreateItemType, isMoveItemType, Location, MaterialGame, MaterialMove, MaterialRules } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Theory } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import { AnimalClass, Ecosystem, Tile } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { SurLesTracesDeDarwinBot } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinBot'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { TFunction } from 'i18next'
import { Trans } from 'react-i18next'
import { NotebookReminder } from '../material/help/helpTopics'
import { compassStock } from '../material/stocks'
import { DISPLAYED_THEORY, me, MY_THEORY, opponent, OPPONENT_SECOND, OPPONENT_THIRD, TutorialSetup } from './TutorialSetup'
import { tutorialIcons } from './tutorialIcons'

type Step = TutorialStep<PlayerColor, MaterialType, LocationType>
type Game = MaterialGame<PlayerColor, MaterialType, LocationType>
type Move = MaterialMove<PlayerColor, MaterialType, LocationType>

/** The line breaks of a text leave a gap between its sentences; the items of a list ("- ") stay close to what they complete */
const withSentenceGaps = (t: TFunction) => ((...args: Parameters<TFunction>) => String(t(...args)).replace(/\n(?!- )/g, '<gap/>')) as TFunction

const text = (key: string) => (t: TFunction) => (
  <Trans i18nKey={`tuto.${key}`} components={tutorialIcons} t={withSentenceGaps(t)} />
)

/**
 * A focus zooms on what its step is about; its margin, in em of the table, keeps a part of the screen free for the
 * popup, never over what is highlighted. Popup positions are in em from the centre of the screen. The Journey board is
 * on the left of the desk, my notebook on its right, the notebook of my opponent below them.
 */
/**
 * An em of a popup is a hundredth of the height of the screen: on the narrowest screen the tutorial is made for, 16:10,
 * half its width is 80 em. A popup 70 em wide at 42 em from the centre stays 3 em from its edge (12 em on 16:9).
 */
const width = { size: { width: 70 } }

const ON_JOURNEY = { margin: { top: 3, bottom: 3, left: 3, right: 26 } }
/** Beside a tile or the Beagle on the Journey board: the popup close to them, room on the right of the screen */
const BESIDE_JOURNEY = { position: { x: 36 }, ...width }
/** The whole Journey board: the popup as far right as the screen allows, the board kept clear of it */
const ON_JOURNEY_BOARD = { margin: { top: 3, bottom: 3, left: 3, right: 31 } }
const BESIDE_JOURNEY_BOARD = { position: { x: 42 }, ...width }
/** The empty space and the tile draw pile, at the bottom left of the Journey board: the popup below the board, between the pile and the empty space */
const ON_DECK = { margin: { top: 2, bottom: 2, left: 3, right: 8 } }
const BELOW_DECK = { position: { x: -14, y: 24 }, ...width }
/** My band and its score, above my notebook: at the top of the screen, the popup below it */
const ON_BAND = { margin: { top: 3, bottom: 22, left: 2, right: 2 } }
const BELOW_BAND = { position: { y: 8 }, ...width }
/** The Lion, the Compass and the Chart reminder of my notebook: room above the Lion, and on the left for a wider popup */
const ON_SURVEY = { margin: { top: 3, bottom: 2, left: 29, right: 1 } }
const BESIDE_SURVEY = { position: { x: -39 }, size: { width: 76 } }
/** A tile to study and its space in my notebook: both boards, the popup below them */
const ON_STUDY = { margin: { top: 2, bottom: 12, left: 2, right: 2 } }
const BELOW_STUDY = { position: { y: 33 }, ...width }
/** The same, wider and a little higher for a longer text (Conrad Martens) */
const BELOW_STUDY_WIDE = { position: { y: 29 }, size: { width: 95 } }
const ON_NOTEBOOK = { margin: { top: 3, bottom: 3, left: 26, right: 3 } }
const BESIDE_NOTEBOOK = { position: { x: -42 }, ...width }
/** Wider, for the Koala: its ecosystem and its class, with their icons, on one line */
const BESIDE_NOTEBOOK_WIDE = { position: { x: -39 }, size: { width: 76 } }
/** My whole notebook: kept clear of the popup beside it */
const ON_WHOLE_NOTEBOOK = { margin: { top: 3, bottom: 3, left: 28, right: 3 } }
/** The Red Kangaroo, at the bottom right of the Journey board, and my Guide, at the bottom left of my notebook: the popup below them */
const ON_GUIDE = { margin: { top: 4, bottom: 19, left: 10, right: 10 } }
const BELOW_GUIDE = { position: { y: 24 }, size: { width: 100 } }
/** The Beagle and the space it sails to: room around them, for the board to be seen */
const ON_BEAGLE = { margin: { top: 9, bottom: 9, left: 9, right: 32 } }
/** The notebook of my opponent, at the bottom left of the desk: the popup above it, on the right */
const ON_OPPONENT = { margin: { top: 3, bottom: 1, left: 4, right: 22 } }
const BESIDE_OPPONENT = { position: { x: 34, y: -6 }, ...width }
const OVER_DESK = { position: { y: 18 }, ...width }

const sailsTo = (space: number) => (move: Move) => isMoveItemType(MaterialType.Beagle)(move) && move.location.x === space
const movesBeagle = isMoveItemType(MaterialType.Beagle)
const refills = (move: Move) => isMoveItemType(MaterialType.Tile)(move) && move.location.type === LocationType.JourneySpace
/** The survey of the Lion and the first bonus of the Red Kangaroo: they wait behind the popup that tells them */
const surveys = isCreateItemType(MaterialType.Compass)

/** The row of the Mammals and the column of Oceania in a notebook (x = ecosystem - 1, y = class - 1) */
const MAMMALS = AnimalClass.Mammal - 1
const OCEANIA = Ecosystem.Oceania - 1

/**
 * The scenario of my 4 first turns (see TutorialSetup). The opponent plays one move at each of their steps: the tile the
 * scenario gives them, with nothing to choose. The moves that come by themselves after mine wait behind the popups that
 * tell them (interrupt), and are played when the last of these popups is closed. Then I play freely, my opponent being
 * played by the bot.
 */
export class Tutorial extends MaterialTutorial<PlayerColor, MaterialType, LocationType> {
  version = 1
  options = { players: [{ id: me }, { id: opponent }] }
  setup = new TutorialSetup()
  players = [
    { id: me },
    {
      id: opponent,
      name: 'Charles',
      // Darwin as he was when he wrote On the Origin of Species: bald, with a grey beard
      avatar: {
        topType: TopType.NoHair,
        facialHairType: FacialHairType.BeardMajestic,
        // The silver grey of the hair: facial hair has no such colour name, only a hex code gives it
        facialHairColor: '#E8E1E1',
        clotheType: ClotheType.BlazerSweater,
        clotheColor: ClotheColorName.Black,
        eyeType: EyeType.Default,
        eyebrowType: EyebrowType.DefaultNatural,
        mouthType: MouthType.Serious,
        skinColor: SkinColor.Light
      }
    }
  ]

  /** My opponent plays what their bot would play, among the moves their step allows */
  getNextMove(rules: MaterialRules<PlayerColor, MaterialType, LocationType>) {
    const tutorial = rules.game.tutorial
    if (!tutorial || this.steps[tutorial.step]?.move?.player !== opponent) return undefined
    return new SurLesTracesDeDarwinBot(opponent).run(rules.game)[0] as Move | undefined
  }

  /** The move of this tile to a notebook */
  private isTile = (tile: Tile) => (move: Move, game: Game) =>
    isMoveItemType(MaterialType.Tile)(move) && move.location.type !== LocationType.TileDeck && this.tiles(game).getItem<Tile>(move.itemIndex).id === tile

  /** Where the tile goes in my notebook when I study it: its space, shown with the tile */
  private destination(game: Game, tile: Tile) {
    const move = new SurLesTracesDeDarwinRules(game).getLegalMoves(me).find((move) => this.isTile(tile)(move, game))
    return move && isMoveItemType(MaterialType.Tile)(move) ? [move.location as Location<PlayerColor, LocationType>] : []
  }

  /** The tiles already on that space (the Koala under the Red Kangaroo): shown with it, not darkened */
  private onDestination(game: Game, tile: Tile) {
    const [space] = this.destination(game, tile)
    return this.tiles(game).player(me).location((l) => space !== undefined && l.type === space.type && l.x === space.x && l.y === space.y)
  }

  private tiles(game: Game) {
    return this.material(game, MaterialType.Tile)
  }

  private myTile(game: Game, tile: Tile) {
    return this.tiles(game).player(me).id(tile)
  }

  private beagle(game: Game) {
    return this.material(game, MaterialType.Beagle)
  }

  private darwin(game: Game) {
    return this.material(game, MaterialType.DarwinToken)
  }

  /**
   * The Journey board and the Beagle: with everything laid on the board (tiles, Theories, Guides, Publications,
   * Compasses), else the mask darkens them on the board
   */
  private onJourneyBoard(game: Game) {
    return [
      this.tiles(game).location(LocationType.JourneySpace),
      this.beagle(game),
      this.material(game, MaterialType.Theory).location((l) => l.type === LocationType.TheoryDisplay || l.type === LocationType.TheoryDeck),
      this.material(game, MaterialType.Guide).location(LocationType.GuideSupply),
      this.material(game, MaterialType.Publication).location(LocationType.PublicationSupply)
    ]
  }

  /** The spaces of the row of the Mammals and of the column of Oceania in my notebook */
  private mammalsAndOceania(): Location<PlayerColor, LocationType>[] {
    return [0, 1, 2, 3]
      .flatMap((x) => [0, 1, 2, 3].map((y) => ({ x, y })))
      .filter(({ x, y }) => x === OCEANIA || y === MAMMALS)
      .map(({ x, y }) => ({ type: LocationType.AnimalSpace, player: me, x, y }))
  }

  /** The board with the stock of Compasses on it: unlimited, it is a static item too */
  private journeyBoard() {
    return { [MaterialType.JourneyBoard]: [{ location: { type: LocationType.JourneyBoard } }], [MaterialType.Compass]: [compassStock] }
  }

  private beagleSpace(space: number) {
    return this.location(LocationType.BeagleSpace).x(space).location
  }


  /**
   * The tile the opponent takes, among the tiles of their turn: the one of the scenario. No focus: the view zooms out
   * of what my last popup showed, for the whole table to be seen while they play.
   */
  private opponentStudies(isScenarioTile: (move: Move, game: Game) => boolean): Step {
    return { move: { player: opponent, filter: isScenarioTile } }
  }

  private takesFrom = ({ x, y }: { x: number; y: number }) => (move: Move, game: Game) => {
    if (!isMoveItemType(MaterialType.Tile)(move) || move.location.type === LocationType.TileDeck) return false
    const { location } = this.tiles(game).getItem(move.itemIndex)
    return location.type === LocationType.JourneySpace && location.x === x && location.y === y
  }

  steps: Step[] = [
    { popup: { text: text('welcome') } },
    {
      popup: {
        text: text('goal'),
        ...width
      }
    },
    {
      popup: {
        text: text('journey'),
        ...BESIDE_JOURNEY_BOARD
      },
      focus: (game) => ({ staticItems: this.journeyBoard(), materials: this.onJourneyBoard(game), ...ON_JOURNEY_BOARD })
    },
    {
      popup: {
        text: text('notebook'),
        ...BESIDE_NOTEBOOK
      },
      // The 16 spaces the text counts, not the rest of the notebook
      focus: () => ({
        locations: [0, 1, 2, 3].flatMap((x) => [0, 1, 2, 3].map((y) => ({ type: LocationType.AnimalSpace, player: me, x, y }))),
        ...ON_WHOLE_NOTEBOOK
      })
    },
    {
      popup: {
        text: text('facing'),
        ...BESIDE_JOURNEY
      },
      focus: (game) => ({ materials: [this.tiles(game).location(LocationType.JourneySpace).location((l) => l.x === 1), this.beagle(game)], ...ON_JOURNEY })
    },

    // Turn 1: the Koala
    {
      popup: { text: text('koala'), ...BELOW_STUDY },
      focus: (game) => ({ materials: [this.tiles(game).id(Tile.Koala), this.beagle(game), this.onDestination(game, Tile.Koala)], locations: this.destination(game, Tile.Koala), ...ON_STUDY }),
      move: { filter: this.isTile(Tile.Koala), interrupt: movesBeagle }
    },
    {
      popup: {
        text: text('koala.placed'),
        ...BESIDE_NOTEBOOK_WIDE
      },
      focus: (game) => ({ materials: [this.myTile(game, Tile.Koala)], ...ON_NOTEBOOK })
    },
    {
      popup: {
        text: text('voyage'),
        ...BESIDE_JOURNEY
      },
      focus: (game) => ({ materials: [this.beagle(game)], locations: [this.beagleSpace(2)], ...ON_BEAGLE }),
      move: { interrupt: refills }
    },
    {
      popup: { text: text('refill'), ...BELOW_DECK },
      focus: (game) => ({ materials: [this.beagle(game), this.tiles(game).location(LocationType.TileDeck)], locations: [{ type: LocationType.JourneySpace, x: 1, y: 0 }], ...ON_DECK }),
      move: {}
    },
    { popup: { text: text('opponent') } },
    this.opponentStudies(this.isTile(Tile.BengalTiger)),
    {
      popup: {
        text: text('tiger'),
        ...BESIDE_OPPONENT
      },
      focus: (game) => ({ materials: [this.darwin(game), this.tiles(game).player(opponent).id(Tile.BengalTiger)], ...ON_OPPONENT })
    },

    // Turn 2: the Lion
    {
      popup: { text: text('lion'), ...BELOW_STUDY },
      focus: (game) => ({ materials: [this.tiles(game).id(Tile.Lion), this.beagle(game), this.onDestination(game, Tile.Lion)], locations: this.destination(game, Tile.Lion), ...ON_STUDY }),
      move: { filter: this.isTile(Tile.Lion), interrupt: surveys }
    },
    {
      popup: {
        text: text('survey'),
        ...BESIDE_SURVEY
      },
      focus: (game) => ({
        materials: [this.myTile(game, Tile.Lion), this.material(game, MaterialType.Compass).player(me)],
        locations: [this.location(LocationType.NotebookReminder).player(me).id(NotebookReminder.Chart).location],
        ...ON_SURVEY
      }),
      // The Compass is taken when the popup is closed; the voyage of the Beagle waits behind the next one
      move: { interrupt: movesBeagle }
    },
    {
      popup: {
        text: text('distance'),
        ...BESIDE_JOURNEY
      },
      focus: (game) => ({ materials: [this.beagle(game)], locations: [this.beagleSpace(7)], ...ON_BEAGLE }),
      move: {}
    },
    this.opponentStudies(this.takesFrom(OPPONENT_SECOND)),

    // Turn 3: the Guide, the Red Kangaroo and a Theory
    {
      popup: {
        text: text('guide'),
        ...BELOW_GUIDE
      },
      focus: (game) => ({
        materials: [this.tiles(game).id(Tile.RedKangaroo), this.material(game, MaterialType.Guide).player(me)],
        ...ON_GUIDE
      })
    },
    {
      popup: { text: text('use-guide'), ...BELOW_GUIDE },
      focus: (game) => ({ materials: [this.material(game, MaterialType.Guide).player(me)], ...ON_GUIDE }),
      move: { filter: isMoveItemType(MaterialType.Guide) }
    },
    {
      popup: { text: text('sail'), ...BESIDE_JOURNEY },
      focus: (game) => ({ materials: [this.beagle(game)], locations: [this.beagleSpace(9)], ...ON_BEAGLE }),
      move: { filter: sailsTo(9) }
    },
    {
      popup: { text: text('kangaroo'), ...BELOW_STUDY },
      focus: (game) => ({ materials: [this.tiles(game).id(Tile.RedKangaroo), this.beagle(game), this.onDestination(game, Tile.RedKangaroo)], locations: this.destination(game, Tile.RedKangaroo), ...ON_STUDY }),
      move: { filter: this.isTile(Tile.RedKangaroo), interrupt: surveys }
    },
    {
      popup: {
        text: text('kangaroo.bonus'),
        ...BESIDE_NOTEBOOK
      },
      focus: (game) => ({ materials: [this.myTile(game, Tile.RedKangaroo), this.darwin(game), this.material(game, MaterialType.Compass).player(me)], ...ON_NOTEBOOK }),
      move: {}
    },
    {
      popup: {
        text: text('cover'),
        ...BESIDE_NOTEBOOK
      },
      focus: (game) => ({ materials: [this.myTile(game, Tile.RedKangaroo), this.myTile(game, Tile.Koala)], ...ON_NOTEBOOK })
    },
    {
      popup: {
        text: text('instinct'),
        ...BESIDE_NOTEBOOK
      },
      focus: (game) => ({ materials: [this.material(game, MaterialType.Theory).player(me).id(MY_THEORY)], ...ON_NOTEBOOK })
    },
    {
      popup: {
        text: text('theory'),
        ...BESIDE_JOURNEY
      },
      focus: (game) => ({
        materials: [this.material(game, MaterialType.Theory).location((l) => l.type === LocationType.TheoryDisplay || l.type === LocationType.TheoryDeck)],
        ...ON_JOURNEY
      }),
      move: {
        filter: (move, game) => {
          if (!isMoveItemType(MaterialType.Theory)(move)) return false
          const theory = this.material(game, MaterialType.Theory).getItem<Theory>(move.itemIndex)
          return theory.location.type === LocationType.TheoryDisplay && theory.id === DISPLAYED_THEORY
        }
      }
    },
    this.opponentStudies(this.takesFrom(OPPONENT_THIRD)),

    // Turn 4: Conrad Martens
    {
      popup: {
        text: text('conrad'),
        ...BELOW_STUDY_WIDE
      },
      focus: (game) => ({ materials: [this.tiles(game).id(Tile.ConradMartens), this.beagle(game), this.onDestination(game, Tile.ConradMartens)], locations: this.destination(game, Tile.ConradMartens), ...ON_STUDY }),
      move: { filter: this.isTile(Tile.ConradMartens), interrupt: movesBeagle }
    },
    {
      popup: {
        text: text('conrad.bonus'),
        ...BESIDE_NOTEBOOK
      },
      focus: (game) => ({
        materials: [this.myTile(game, Tile.ConradMartens), this.material(game, MaterialType.Compass).player(me)],
        ...ON_NOTEBOOK
      })
    },
    {
      popup: {
        text: text('publication'),
        ...BESIDE_NOTEBOOK
      },
      focus: (game) => ({
        materials: [this.tiles(game).player(me).location((l) => l.type === LocationType.AnimalSpace && (l.y === MAMMALS || l.x === OCEANIA))],
        locations: [...this.mammalsAndOceania(), { type: LocationType.PublicationSpace, player: me }],
        ...ON_NOTEBOOK
      })
    },
    {
      popup: {
        text: text('end'),
        ...BELOW_BAND
      },
      // My band, with my score
      focus: () => ({ locations: [{ type: LocationType.NotebookBand, player: me }], ...ON_BAND })
    },
    {
      popup: {
        text: text('help'),
        ...OVER_DESK
      }
    },
    {
      popup: {
        text: text('free'),
        ...OVER_DESK
      },
      move: {}
    }
  ]
}
