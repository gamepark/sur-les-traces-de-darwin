import { css } from '@emotion/react'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Tile } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import classificationIcon from '../../images/icons/classification.webp'
import envelopeIcon from '../../images/icons/envelope.webp'
import compass from '../../images/tokens/compass.webp'
import darwin from '../../images/tokens/darwin.webp'
import guide from '../../images/icons/guide-icon.jpg'
import publication from '../../images/tokens/publication-1.webp'
import { theoryBackImage } from '../backImages'
import { PieceLink } from './HelpLink'

/* The framework shrinks the images of a help text: && passes it */
export const inlineCss = css`
  && {
    height: 1.3em;
    width: auto;
    top: 0;
    margin: 0 0.1em;
    vertical-align: -0.3em;
  }
`

const ovalCss = css`
  && {
    border-radius: 50%;
  }
`

const wideCss = css`
  && {
    height: 1.1em;
    vertical-align: -0.15em;
  }
`

/**
 * The pieces of the game drawn in the sentences of the helps rather than named, each one opening its help:
 * <compass/>, <guide/>, <pub/>, <theory/>, <darwin/>, <env/>, <cls/>; and the characters named, as links:
 * <henslow>John Henslow</henslow>, <charles>Charles Darwin</charles>.
 */
export const pieceIcons = () => ({
  compass: (
    <PieceLink type={MaterialType.Compass} bare>
      <img src={compass} alt="" css={inlineCss} />
    </PieceLink>
  ),
  guide: (
    <PieceLink type={MaterialType.Guide} id={1} bare>
      <img src={guide} alt="" css={[inlineCss, ovalCss]} />
    </PieceLink>
  ),
  pub: (
    <PieceLink type={MaterialType.Publication} id={1} bare>
      <img src={publication} alt="" css={inlineCss} />
    </PieceLink>
  ),
  theory: (
    <PieceLink type={MaterialType.Theory} bare>
      <img src={theoryBackImage()} alt="" css={[inlineCss, wideCss]} />
    </PieceLink>
  ),
  darwin: (
    <PieceLink type={MaterialType.DarwinToken} bare>
      <img src={darwin} alt="" css={inlineCss} />
    </PieceLink>
  ),
  env: (
    <PieceLink type={MaterialType.Envelope} bare>
      <img src={envelopeIcon} alt="" css={[inlineCss, wideCss]} />
    </PieceLink>
  ),
  cls: (
    <PieceLink type={MaterialType.Classification} bare>
      <img src={classificationIcon} alt="" css={inlineCss} />
    </PieceLink>
  ),
  henslow: <PieceLink type={MaterialType.Tile} id={Tile.JohnHenslow} />,
  charles: <PieceLink type={MaterialType.Tile} id={Tile.CharlesDarwin} />,
  england: <PieceLink type={MaterialType.EnglandBoard} />,
  b: <strong />
})
