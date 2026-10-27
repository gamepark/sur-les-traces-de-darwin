import { Avatar, MaterialLogProps } from '@gamepark/react-game'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Theory } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import { Tile } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { BEAGLE_SPACES } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/JourneyHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { MaterialGame, MoveItem, StartPlayerTurn } from '@gamepark/rules-api'
import { FC } from 'react'
import { Trans } from 'react-i18next'
import beagle from '../images/tokens/beagle.webp'
import compass from '../images/tokens/compass.webp'
import darwin from '../images/tokens/darwin.webp'
import { theoryDescription } from '../material/TheoryDescription'
import { tileImages } from '../material/TileImages'
import { guideDescription, publicationDescription } from '../material/TokenDescriptions'
import { leather } from '../panels/leather'
import { isGain } from './logHelpers'
import { BeagleLink, TheoryLink, TileLink, Who } from './LogLinks'
import { gainCss, nameCss, pinCss, roundCss, shipCss, theoryThumbCss, thumbCss, tokenCss } from './logs.css'

const rulesOf = (game: MaterialGame) => new SurLesTracesDeDarwinRules(game)

/** A stop of the voyage: the turn of a naturalist begins */
const Stop: FC<{ player: PlayerColor }> = ({ player }) => (
  <>
    <Avatar playerId={player} css={pinCss(leather[player])} />
    <span css={nameCss}>
      <Who player={player} />
    </span>
  </>
)

/** The first stop: the game given is the current one, whose turn may be over (end of the game) */
export const FirstStopLog: FC<{ game: MaterialGame }> = ({ game }) =>
  game.rule?.player !== undefined ? <Stop player={game.rule.player as PlayerColor} /> : null

export const StopLog: FC<MaterialLogProps<StartPlayerTurn>> = ({ move }) => <Stop player={move.player as PlayerColor} />

const TileThumb: FC<{ tile: Tile }> = ({ tile }) => <img src={tileImages[tile]} alt="" css={thumbCss} />

/** An animal studied (rulebook p. 7), laid over the one already on its space if any (p. 10) */
export const StudyLog: FC<MaterialLogProps<MoveItem>> = ({ move, context }) => {
  const rules = rulesOf(context.game)
  const tile = rules.material(MaterialType.Tile).getItem<Tile>(move.itemIndex).id
  const covered = move.location.z
    ? rules
        .material(MaterialType.Tile)
        .location(LocationType.AnimalSpace)
        .player(move.location.player)
        .location((location) => location.x === move.location.x && location.y === move.location.y && location.z === move.location.z! - 1)
        .getItem<Tile>()?.id
    : undefined
  return (
    <>
      <TileThumb tile={tile} />
      <span>
        {covered !== undefined ? (
          <Trans i18nKey="log.study.over" defaults="studies <tile/>, over <covered/>" components={{ tile: <TileLink tile={tile} />, covered: <TileLink tile={covered} /> }} />
        ) : (
          <Trans i18nKey="log.study" defaults="studies <tile/>" components={{ tile: <TileLink tile={tile} /> }} />
        )}
      </span>
    </>
  )
}

/** A character joins the notebook (p. 7) */
export const InspirationLog: FC<MaterialLogProps<MoveItem>> = ({ move, context }) => {
  const tile = rulesOf(context.game).material(MaterialType.Tile).getItem<Tile>(move.itemIndex).id
  return (
    <>
      <TileThumb tile={tile} />
      <span>
        <Trans i18nKey="log.inspire" defaults="takes inspiration from <tile/>" components={{ tile: <TileLink tile={tile} /> }} />
      </span>
    </>
  )
}

const GuideThumb: FC<{ game: MaterialGame }> = ({ game }) => {
  const rules = rulesOf(game)
  const guide = rules.material(MaterialType.Guide).location(LocationType.GuideSpace).player(game.rule?.player).getItem()
  const image = guideDescription.images[guide?.id as keyof typeof guideDescription.images] ?? guideDescription.images[1]
  return <img src={image} alt="" css={[tokenCss, roundCss]} />
}

/** A Guide spent to Sail one space forward or back (p. 9) */
export const SailLog: FC<MaterialLogProps<MoveItem>> = ({ move, context }) => {
  const from = rulesOf(context.game).material(MaterialType.Beagle).getItem()!.location.x!
  return (
    <>
      <GuideThumb game={context.game} />
      <span>
        {move.location.x === (from + 1) % BEAGLE_SPACES ? (
          <Trans i18nKey="log.sail.forward" defaults="sails the <beagle>Beagle</beagle> one space forward with a Guide" components={{ beagle: <BeagleLink /> }} />
        ) : (
          <Trans i18nKey="log.sail.back" defaults="sails the <beagle>Beagle</beagle> one space back with a Guide" components={{ beagle: <BeagleLink /> }} />
        )}
      </span>
    </>
  )
}

/** A Guide spent to Probe: the 3 facing tiles go under the draw pile, 3 new ones are revealed (p. 9) */
export const ProbeLog: FC<MaterialLogProps> = ({ context }) => (
  <>
    <GuideThumb game={context.game} />
    <span>
      <Trans i18nKey="log.probe" defaults="probes with a Guide: 3 new tiles face the <beagle>Beagle</beagle>" components={{ beagle: <BeagleLink /> }} />
    </span>
  </>
)

/** All that the action brings, on one line, told on its first gain */
export const GainsLog: FC<MaterialLogProps<MoveItem>> = ({ context }) => {
  const rules = rulesOf(context.game)
  const gains = context.action.consequences.filter(isGain) as MoveItem[]
  const guides = gains.filter((move) => move.itemType === MaterialType.Guide)
  const publications = gains.filter((move) => move.itemType === MaterialType.Publication)
  const holder = rules.material(MaterialType.DarwinToken).getItem()?.location.player as PlayerColor | undefined
  return (
    <>
      {guides.length > 0 && (
        <span css={gainCss}>
          {guides.map((move) => (
            <img
              key={move.itemIndex}
              src={guideDescription.images[rules.material(MaterialType.Guide).getItem(move.itemIndex).id as keyof typeof guideDescription.images]}
              alt=""
              css={[tokenCss, roundCss]}
            />
          ))}
          <Trans i18nKey="log.guides" defaults="{count, plural, one {a Guide} other {# Guides}}" values={{ count: guides.length }} />
        </span>
      )}
      {gains.some((move) => move.itemType === MaterialType.Compass) && (
        <span css={gainCss}>
          <img src={compass} alt="" css={tokenCss} />
          <Trans i18nKey="log.compass" defaults="a Compass" />
        </span>
      )}
      {gains.some((move) => move.itemType === MaterialType.DarwinToken) && (
        <span css={gainCss}>
          <img src={darwin} alt="" css={tokenCss} />
          {holder !== undefined ? (
            <Trans i18nKey="log.darwin.from" defaults="the Darwin token, taken from <holder/>" components={{ holder: <Who player={holder} /> }} />
          ) : (
            <Trans i18nKey="log.darwin" defaults="the Darwin token" />
          )}
        </span>
      )}
      {publications.length > 0 && (
        <span css={gainCss}>
          {publications.map((move) => (
            <img
              key={move.itemIndex}
              src={publicationDescription.images[rules.material(MaterialType.Publication).getItem(move.itemIndex).id as keyof typeof publicationDescription.images]}
              alt=""
              css={tokenCss}
            />
          ))}
          <Trans
            i18nKey="log.publications"
            defaults="{count, plural, one {a Publication, 5 VP} other {# Publications, # × 5 VP}}"
            values={{ count: publications.length }}
          />
        </span>
      )}
    </>
  )
}

const TheoryThumb: FC<{ theory: Theory }> = ({ theory }) => <img src={theoryDescription.images[theory]} alt="" css={theoryThumbCss} />

/** A Theory developed, from the display or from the top of the draw pile: laid face up in the notebook, it is known by all */
export const TheoryLog: FC<MaterialLogProps<MoveItem>> = ({ move, context }) => {
  const theory = rulesOf(context.game).material(MaterialType.Theory).getItem<Theory>(move.itemIndex).id ?? (move.reveal?.id as Theory | undefined)
  if (theory === undefined) return <Trans i18nKey="log.theory.deck" defaults="develops the Theory on top of the draw pile" />
  return (
    <>
      <TheoryThumb theory={theory} />
      <span>
        <Trans i18nKey="log.theory" defaults="develops <theory/>" components={{ theory: <TheoryLink theory={theory} /> }} />
      </span>
    </>
  )
}

/** A 7th Theory: one goes back under the draw pile (p. 10) */
export const ReturnTheoryLog: FC<MaterialLogProps<MoveItem>> = ({ move, context }) => {
  const theory = rulesOf(context.game).material(MaterialType.Theory).getItem<Theory>(move.itemIndex).id
  return (
    <>
      <TheoryThumb theory={theory} />
      <span>
        <Trans i18nKey="log.theory.return" defaults="returns <theory/> under the draw pile" components={{ theory: <TheoryLink theory={theory} /> }} />
      </span>
    </>
  )
}

const Ship = () => <img src={beagle} alt="" css={shipCss} />

/** The Beagle sails as far as the tile taken (p. 8) */
export const VoyageLog: FC<MaterialLogProps<MoveItem>> = ({ move, context }) => {
  const from = rulesOf(context.game).material(MaterialType.Beagle).getItem()!.location.x!
  const spaces = (move.location.x! - from + BEAGLE_SPACES) % BEAGLE_SPACES
  return (
    <>
      <Ship />
      <Trans i18nKey="log.voyage" defaults="the Beagle sails {spaces, plural, one {# space} other {# spaces}}" values={{ spaces }} />
    </>
  )
}

/** The last tile of the draw pile is laid: the voyage is over (p. 11) */
export const EndOfVoyageLog: FC = () => (
  <>
    <Ship />
    <Trans i18nKey="log.end" defaults="the draw pile is empty: the voyage is over" />
  </>
)
