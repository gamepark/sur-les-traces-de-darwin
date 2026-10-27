import { css } from '@emotion/react'
import { DropAreaDescription } from '@gamepark/react-game'

/**
 * Where a dragged piece can land. The framework marks the possible places with a white shine, lost on the light paper of
 * the boards: the same shine, lightly tinted with the leaf green of the hovered place, so that it stands out.
 */
const tintedShineCss = css`
  &&::after {
    background: linear-gradient(
      to bottom right,
      rgba(110, 170, 90, 0) 0%,
      rgba(110, 170, 90, 0) 34%,
      rgba(110, 170, 90, 0.55) 50%,
      rgba(110, 170, 90, 0) 66%,
      rgba(110, 170, 90, 0) 100%
    );
  }
`

export const tintedDropArea = (size: { width: number; height: number; borderRadius?: number }) =>
  new DropAreaDescription({ ...size, extraCss: tintedShineCss })
