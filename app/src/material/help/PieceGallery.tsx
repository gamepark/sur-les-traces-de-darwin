import { css } from '@emotion/react'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { MaterialComponent, PlayMoveButton, useMaterialDescription } from '@gamepark/react-game'
import { HelpDisplayType, HelpHistory, MaterialMoveBuilder } from '@gamepark/rules-api'
import { FC, MouseEvent, useState } from 'react'
import displayHelp = MaterialMoveBuilder.displayHelp

/** How much a hovered piece grows */
const ZOOM = 3
/** The room left between a grown piece and the edge of the page that scrolls, in px */
const MARGIN = 16

/**
 * Pieces of the game, small, side by side (as in Paper Tales): hovered, a piece grows to be read (unless zoom is
 * false, for pieces shown large enough); a click opens its help
 */
export const PieceGallery: FC<{ type: MaterialType; ids: number[]; scale?: number; gap?: number; spread?: boolean; zoom?: boolean }> = ({ type, ids, scale = 0.8, gap = 0.5, spread, zoom = true }) => {
  const [hover, setHover] = useState<{ id: number; x: number; y: number }>()
  const description = useMaterialDescription(type)
  /* An irregular piece has its shadow baked in its image: a second one would be drawn beside it */
  const width = description?.getSize(ids[0]).width ?? 0
  const bakedShadow = !!(description as { transparency?: boolean } | undefined)?.transparency
  /**
   * The grown piece is moved back into the visible part of the page that scrolls (the first ancestor that scrolls), so
   * that a piece on the edge of the page is not cut by it
   */
  const onEnter = (id: number) => (event: MouseEvent<HTMLElement>) => {
    const piece = event.currentTarget.getBoundingClientRect()
    let page: HTMLElement | null = event.currentTarget.parentElement
    while (page && !/(auto|scroll)/.test(getComputedStyle(page).overflowY)) page = page.parentElement
    const visible = page?.getBoundingClientRect() ?? { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight }
    const shift = (start: number, end: number, min: number, max: number) => {
      const centre = (start + end) / 2
      const half = ((end - start) * ZOOM) / 2
      if (centre - half < min + MARGIN) return min + MARGIN - (centre - half)
      if (centre + half > max - MARGIN) return max - MARGIN - (centre + half)
      return 0
    }
    setHover({ id, x: shift(piece.left, piece.right, visible.left, visible.right), y: shift(piece.top, piece.bottom, visible.top, visible.bottom) })
  }
  return (
    <div
      css={[galleryCss, spread && gridCss]}
      style={{ fontSize: `${scale}em`, gap: `${gap}em`, gridTemplateColumns: spread ? `repeat(auto-fill, minmax(${width}em, 1fr))` : undefined }}
    >
      {ids.map((id) => {
        const size = description?.getSize(id)
        return (
          <PlayMoveButton
            key={id}
            css={pieceCss}
            style={size && { width: `${size.width}em`, height: `${size.height}em` }}
            move={displayHelp({ type: HelpDisplayType.Material, itemType: type, item: { id } }, HelpHistory.Keep)}
            transient
            onMouseEnter={zoom ? onEnter(id) : undefined}
            onMouseLeave={zoom ? () => setHover(undefined) : undefined}
          >
            <div css={[zoomCss, !bakedShadow && shadowCss]} style={hover?.id === id ? { transform: `translate(-50%, -50%) translate(${hover.x}px, ${hover.y}px)` } : undefined}>
              <MaterialComponent type={type} itemId={id} />
            </div>
          </PlayMoveButton>
        )
      })}
    </div>
  )
}

const galleryCss = css`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5em;
  margin: 0.5em 0 0.3em;
`

/** As many columns as the width holds, spread over it: the galleries one under the other line up */
const gridCss = css`
  display: grid;
  justify-items: center;
`

/** The place of a piece in the gallery, at its size at rest (see the style of the button), without the wax of the buttons */
const pieceCss = css`
  && {
    padding: 0;
    border: 0;
    border-radius: 0;
    background: none;
    box-shadow: none;
    cursor: pointer;
    font-size: 1em;
    position: relative;
  }

  &&:hover,
  &&:focus,
  &&:active {
    background: none;
  }

  &&:hover {
    z-index: 2;
  }
`

/**
 * The piece, drawn at its grown size and shrunk at rest, so that it stays sharp when it grows. Hovered, it grows above
 * its neighbours at once and lets the pointer through, so that only the place of the piece is hovered
 */
const zoomCss = css`
  position: absolute;
  left: 50%;
  top: 50%;
  font-size: ${ZOOM}em;
  transform: translate(-50%, -50%) scale(${1 / ZOOM});
  pointer-events: none;
  transition: transform 50ms ease-in-out;
`

const shadowCss = css`
  filter: drop-shadow(0.15em 0.2em 0 #00000040);
`
