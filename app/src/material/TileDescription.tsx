import { ItemContext, TokenDescription } from '@gamepark/react-game'
import { isMoveItemsAtOnce, isMoveItemType, MaterialItem, MaterialMove, MaterialMoveBuilder } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { isCharacter, Tile } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import back from '../images/tiles/tile-back.jpg'
import { tileBackImage } from './backImages'
import { byEdition } from './edition'
import { frenchTileImages, tileImage, tileImages } from './TileImages'
import { hoveredItemMenuAboveCss } from './hoverMenuCss'
import { TileHelp } from './help/TileHelp'
import { TileSeal } from './TileSeal'
import { snapOnViewChange } from './snapOnViewChange'
import { css } from '@emotion/react'
import { RuleId } from '@gamepark/sur-les-traces-de-darwin/rules/RuleId'
import { JourneyHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/JourneyHelper'

/** 45 mm tiles at 100 px per cm, cut 0.2 mm inside the cut line, rounded corners */
export class TileDescription extends TokenDescription {
  getItemExtraCss(item: MaterialItem, context: ItemContext) {
    return [snapOnViewChange(item), isOutOfReach(item, context) && outOfReachCss, hoveredItemMenuAboveCss]
  }

  width = 4.47
  height = 4.47
  borderRadius = 0.25
  images = tileImages
  backImage = back

  /** The tiles print the names of the animals and characters: drawn from the edition of the language played */
  getImage(tile: Tile) {
    return tileImage(tile)
  }

  getImages() {
    return [...Object.values(byEdition(tileImages, frenchTileImages)), tileBackImage()]
  }

  getBackImage() {
    return tileBackImage()
  }
  menuAlwaysVisible = true
  help = TileHelp

  /**
   * A pile of the England board: its top tile has the same help as anywhere else; a click on a tile face down under it
   * opens the help of the pile (how many are left, what a correspondence costs)
   */
  displayHelp(item: MaterialItem, context: ItemContext) {
    const { type, id } = item.location
    const underPile = (type === LocationType.EnglandCharacterPile || type === LocationType.EnglandAnimalPile) && item.id === undefined
    return underPile ? MaterialMoveBuilder.displayLocationHelp({ type, id }) : super.displayHelp(item, context)
  }

  /** Probe moves the 3 facing tiles at once: it is played with its button on the Beagle, never by dragging a tile */
  canDrag(move: MaterialMove, context: ItemContext) {
    return !isMoveItemsAtOnce(move) && super.canDrag(move, context)
  }

  /** A click on a tile opens its help: it is studied with its button, or by dragging it to the notebook */
  getItemMenu(item: MaterialItem, context: ItemContext, legalMoves: MaterialMove[]) {
    const move = legalMoves.find(
      (move) => isMoveItemType(MaterialType.Tile)(move) && move.itemIndex === context.index && move.location.type !== LocationType.TileDeck
    )
    if (!move) return
    // The seal alone, on the bottom centre of the tile: the corners carry the bonus and the crown, the bottom centre is
    // almost always empty (grass, branch, water). The action is told by the icon and the tooltip
    return <TileSeal move={move} character={isCharacter(item.id as Tile)} />
  }
}

/**
 * While I choose a tile, the tiles of the Journey board that do not face the Beagle are veiled, so that the 3 I can take
 * stand out (a veil on the face, not a filter: a filter would flatten the 3D); but not while a popup of the tutorial is open
 */
const isOutOfReach = (item: MaterialItem, context: ItemContext) => {
  if (item.location.type !== LocationType.JourneySpace) return false
  // While a popup of the tutorial is open, the framework darkens what the step does not show: the veil would darken a
  // tile it shows
  const tutorial = context.rules.game.tutorial
  if (tutorial && !tutorial.popupClosed) return false
  const rule = context.rules.game.rule
  if (rule?.id !== RuleId.Study || context.player === undefined || rule.player !== context.player) return false
  return !new JourneyHelper(context.rules.game).facingSpaces.some((space) => space.x === item.location.x && space.y === item.location.y)
}

const outOfReachCss = css`
  > * > *:first-of-type::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: rgba(40, 28, 12, 0.28);
    transition: opacity 0.15s;
  }

  /* The veil lifts on hover, to read the tile (the hover is read on the parent: the framework cuts the pointer events of the item) */
  *:hover > & > * > *:first-of-type::before {
    opacity: 0;
  }
`

export const tileDescription = new TileDescription()
