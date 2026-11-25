import { MaterialLogProps } from '@gamepark/react-game'
import { MoveItem } from '@gamepark/rules-api'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Tile } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { correspondenceCost } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/EnglandHelper'
import { FC } from 'react'
import { Trans } from 'react-i18next'
import { TileLink } from '../LogLinks'
import { rulesOf } from '../logHelpers'
import envelope from '../../images/tokens/envelope.jpg'
import { costCss, costIconCss } from '../logs.css'
import { TileThumb } from '../thumbs'

/** An animal studied (rulebook p. 7) */
export const StudyLog: FC<MaterialLogProps<MoveItem>> = ({ move, context }) => {
  const tile = rulesOf(context.game).material(MaterialType.Tile).getItem<Tile>(move.itemIndex).id
  return (
    <>
      <TileThumb tile={tile} />
      <span>
        <Trans i18nKey="log.study" defaults="<b>Studies</b> <tile/>" components={{ b: <b />, tile: <TileLink tile={tile} /> }} />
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
        <Trans i18nKey="log.inspire" defaults="<b>Takes inspiration from</b> <tile/>" components={{ b: <b />, tile: <TileLink tile={tile} /> }} />
      </span>
    </>
  )
}

/** Correspondances rules p. 6: a tile taken on top of a pile of the England board, paid with Envelopes */
export const CorrespondenceLog: FC<MaterialLogProps<MoveItem>> = ({ move, context }) => {
  const item = rulesOf(context.game).material(MaterialType.Tile).getItem<Tile>(move.itemIndex)
  return (
    <>
      <TileThumb tile={item.id} />
      <span>
        <Trans
          i18nKey="log.correspondence"
          defaults="<b>Correspondence</b>: takes the tile <tile/> <cost>−{cost}</cost> <env/>"
          values={{ cost: correspondenceCost(item.location.type) }}
          components={{ b: <b />, tile: <TileLink tile={item.id} />, cost: <span css={costCss} />, env: <img src={envelope} alt="" css={costIconCss} /> }}
        />
      </span>
    </>
  )
}
