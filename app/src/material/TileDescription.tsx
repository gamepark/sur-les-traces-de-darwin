import { faBookOpen } from '@fortawesome/free-solid-svg-icons/faBookOpen'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { ItemContext, ItemMenuButton, TokenDescription } from '@gamepark/react-game'
import { isMoveItemsAtOnce, isMoveItemType, MaterialItem, MaterialMove } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { isCharacter, Tile } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { Trans } from 'react-i18next'
import back from '../images/tiles/tile-back.jpg'
import { tileImages } from './TileImages'
import { snapOnViewChange } from './snapOnViewChange'

/** 45 mm tiles at 100 px per cm, cut 0.2 mm inside the cut line, rounded corners */
export class TileDescription extends TokenDescription {
  getItemExtraCss(item: MaterialItem) {
    return snapOnViewChange(item)
  }

  width = 4.47
  height = 4.47
  borderRadius = 0.25
  images = tileImages
  backImage = back
  menuAlwaysVisible = true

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
    return (
      <ItemMenuButton
        move={move}
        x={0}
        y={2.6}
        label={
          isCharacter(item.id as Tile) ? (
            <Trans i18nKey="button.inspire" defaults="Take inspiration" />
          ) : (
            <Trans i18nKey="button.study" defaults="Study" />
          )
        }
      >
        <FontAwesomeIcon icon={faBookOpen} />
      </ItemMenuButton>
    )
  }
}

export const tileDescription = new TileDescription()
