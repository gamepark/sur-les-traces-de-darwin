import { Theory } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import { Tile } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { FC, ReactNode } from 'react'
import { theoryDescription } from '../material/TheoryDescription'
import { tileImage } from '../material/TileImages'
import { actionIconCss, theoryThumbCss, thumbCss } from './logs.css'

/** The pictures of the actions in a column of their own, whatever their shape: the texts after them line up */
export const ActionIcon: FC<{ children?: ReactNode }> = ({ children }) => <span css={actionIconCss}>{children}</span>

/** The picture of the piece an entry of the journal is about */
export const TileThumb: FC<{ tile: Tile }> = ({ tile }) => (
  <ActionIcon>
    <img src={tileImage(tile)} alt="" css={thumbCss} />
  </ActionIcon>
)

export const TheoryThumb: FC<{ theory: Theory }> = ({ theory }) => (
  <ActionIcon>
    <img src={theoryDescription.images[theory]} alt="" css={theoryThumbCss} />
  </ActionIcon>
)
