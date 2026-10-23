import { MaterialLogProps } from '@gamepark/react-game'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Theory } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import { Tile } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { BEAGLE_SPACES } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/JourneyHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { MaterialGame, MoveItem } from '@gamepark/rules-api'
import { FC } from 'react'
import { Trans } from 'react-i18next'
import { TheoryLink, TileLink, Who } from './LogLinks'

/** The naturalist whose turn it is, read on the game before the move */
const turnPlayer = (game: MaterialGame) => game.rule?.player as PlayerColor

const tileAt = (game: MaterialGame, index: number) => new SurLesTracesDeDarwinRules(game).material(MaterialType.Tile).getItem<Tile>(index)

/** An animal studied (rulebook p. 7), laid over the one already on its space if any (p. 10) */
export const StudyLog: FC<MaterialLogProps<MoveItem>> = ({ move, context }) => {
  const tile = tileAt(context.game, move.itemIndex).id
  const components = { who: <Who player={move.location.player as PlayerColor} />, tile: <TileLink tile={tile} /> }
  const covered = move.location.z
    ? new SurLesTracesDeDarwinRules(context.game)
        .material(MaterialType.Tile)
        .location((location) => location.type === move.location.type && location.player === move.location.player && location.x === move.location.x && location.y === move.location.y && location.z === move.location.z! - 1)
        .getItem<Tile>()?.id
    : undefined
  if (covered !== undefined) {
    return <Trans i18nKey="log.study.over" defaults="<who/> studies <tile/>, over <covered/>" components={{ ...components, covered: <TileLink tile={covered} /> }} />
  }
  return <Trans i18nKey="log.study" defaults="<who/> studies <tile/>" components={components} />
}

/** A character joins the notebook (p. 7) */
export const InspirationLog: FC<MaterialLogProps<MoveItem>> = ({ move, context }) => (
  <Trans
    i18nKey="log.inspire"
    defaults="<who/> takes inspiration from <tile/>"
    components={{ who: <Who player={move.location.player as PlayerColor} />, tile: <TileLink tile={tileAt(context.game, move.itemIndex).id} /> }}
  />
)

/** A Guide spent to Sail one space forward or back (p. 9) */
export const SailLog: FC<MaterialLogProps<MoveItem>> = ({ move, context }) => {
  const beagle = new SurLesTracesDeDarwinRules(context.game).material(MaterialType.Beagle).getItem()!.location.x!
  const who = <Who player={turnPlayer(context.game)} />
  if (move.location.x === (beagle + 1) % BEAGLE_SPACES) {
    return <Trans i18nKey="log.sail.forward" defaults="<who/> uses a Guide: the Beagle sails one space forward" components={{ who }} />
  }
  return <Trans i18nKey="log.sail.back" defaults="<who/> uses a Guide: the Beagle sails one space back" components={{ who }} />
}

/** A Guide spent to Probe: the 3 facing tiles go under the draw pile, 3 new ones are revealed (p. 9) */
export const ProbeLog: FC<MaterialLogProps> = ({ context }) => (
  <Trans i18nKey="log.probe" defaults="<who/> uses a Guide to Probe: 3 new tiles face the Beagle" components={{ who: <Who player={turnPlayer(context.game)} /> }} />
)

/** The Beagle sails as far as the tile taken (p. 8) */
export const VoyageLog: FC<MaterialLogProps<MoveItem>> = ({ move, context }) => {
  const from = new SurLesTracesDeDarwinRules(context.game).material(MaterialType.Beagle).getItem()!.location.x!
  const spaces = (move.location.x! - from + BEAGLE_SPACES) % BEAGLE_SPACES
  return <Trans i18nKey="log.voyage" defaults="The Beagle sails {spaces, plural, one {# space} other {# spaces}}" values={{ spaces }} />
}

export const GuideLog: FC = () => <Trans i18nKey="log.guide" defaults="hires a Guide" />

export const CompassLog: FC = () => <Trans i18nKey="log.compass" defaults="takes a Compass" />

export const PublicationLog: FC = () => <Trans i18nKey="log.publication" defaults="writes a Publication: 5 VP" />

/** The Darwin token goes to the naturalist who studies an emblematic animal, taken from the one who held it (p. 7) */
export const DarwinTokenLog: FC<MaterialLogProps<MoveItem>> = ({ context }) => {
  const holder = new SurLesTracesDeDarwinRules(context.game).material(MaterialType.DarwinToken).getItem()?.location.player as PlayerColor | undefined
  if (holder === undefined) return <Trans i18nKey="log.darwin" defaults="takes the Darwin token" />
  return <Trans i18nKey="log.darwin.from" defaults="takes the Darwin token from <holder/>" components={{ holder: <Who player={holder} /> }} />
}

/** A Theory developed, from the display or from the top of the draw pile: laid face up in the notebook, it is known by all */
export const TheoryLog: FC<MaterialLogProps<MoveItem>> = ({ move, context }) => {
  const theory = new SurLesTracesDeDarwinRules(context.game).material(MaterialType.Theory).getItem<Theory>(move.itemIndex).id ?? (move.reveal?.id as Theory | undefined)
  const who = <Who player={move.location.player as PlayerColor} />
  if (theory === undefined) return <Trans i18nKey="log.theory.deck" defaults="<who/> develops the Theory on top of the draw pile" components={{ who }} />
  return <Trans i18nKey="log.theory" defaults="<who/> develops the Theory <theory/>" components={{ who, theory: <TheoryLink theory={theory} /> }} />
}

/** A 7th Theory: one goes back under the draw pile (p. 10) */
export const ReturnTheoryLog: FC<MaterialLogProps<MoveItem>> = ({ move, context }) => {
  const item = new SurLesTracesDeDarwinRules(context.game).material(MaterialType.Theory).getItem<Theory>(move.itemIndex)
  return (
    <Trans
      i18nKey="log.theory.return"
      defaults="<who/> returns the Theory <theory/> under the draw pile"
      components={{ who: <Who player={item.location.player as PlayerColor} />, theory: <TheoryLink theory={item.id} /> }}
    />
  )
}

/** The last tile of the draw pile is laid: the voyage is over (p. 11) */
export const EndOfVoyageLog: FC = () => <Trans i18nKey="log.end" defaults="The draw pile is empty: the voyage is over" />
