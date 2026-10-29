import { FC } from 'react'
import { inlineCss } from './PieceIcons'

/** A picture drawn in the sentence of a help, at the height of the text */
export const InlineImage: FC<{ src: string }> = ({ src }) => <img src={src} alt="" css={inlineCss} />
