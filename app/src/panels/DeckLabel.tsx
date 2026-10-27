import { css, keyframes } from '@emotion/react'
import { useRules } from '@gamepark/react-game'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC, useEffect, useRef, useState } from 'react'
import { Trans } from 'react-i18next'
import { slipCss } from '../material/sealStyles'
import { rotateAround, TILE_DECK_ROTATION, tileDeckCoordinates } from '../locators/TableLayout'
import { TableAnchor } from '../table/TableAnchor'
import { fellFont, wax } from '../theme/logbook'

/**
 * The tiles left in the draw pile (validated mockup « Étiquette de papier »): a slip of paper tucked under the pile,
 * askew like it, across its bottom left corner. The game ends when the last tile is placed on the board.
 */
export const DeckLabel: FC = () => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const count = rules.material(MaterialType.Tile).location(LocationType.TileDeck).length
  if (!count) return null
  return (
    <TableAnchor position={labelPosition(count)} z={5} css={labelCss}>
      <Trans i18nKey="deck.count" defaults="{n, plural, one {<count/> tile} other {<count/> tiles}}" values={{ n: count }} components={{ count: <RollingNumber value={count} /> }} />
    </TableAnchor>
  )
}

/**
 * The deck shows up to 20 tiles, each 0.05 em up and left of the one below. The slip lies across the bottom left corner
 * of the top tile, askew like it: its top left corner (the anchor) a little left of and above that corner.
 */
const DECK_LIMIT = 20
const DECK_GAP = -0.05
const HALF_TILE = 4.47 / 2

const labelPosition = (count: number) => {
  const shift = (Math.min(count, DECK_LIMIT) - 1) * DECK_GAP
  return rotateAround(tileDeckCoordinates, { x: shift - HALF_TILE - 0.9, y: shift + HALF_TILE - 0.55 }, TILE_DECK_ROTATION)
}

/**
 * A number that rolls like an odometer when it changes: only the digits that change roll, the old one going up and out,
 * the new one coming in from below
 */
const RollingNumber: FC<{ value: number }> = ({ value }) => {
  const [previous, setPrevious] = useState<number>()
  const last = useRef(value)
  useEffect(() => {
    if (last.current === value) return
    setPrevious(last.current)
    last.current = value
    const timeout = setTimeout(() => setPrevious(undefined), ROLL_DURATION)
    return () => clearTimeout(timeout)
  }, [value])
  // Aligned on the units: from 10 to 9, the tens roll out to nothing while the units roll from 0 to 9
  const width = Math.max(String(value).length, previous !== undefined ? String(previous).length : 0)
  const digits = String(value).padStart(width, ' ')
  const before = previous !== undefined ? String(previous).padStart(width, ' ') : undefined
  return (
    <span css={numberCss}>
      {[...digits].map((digit, index) => {
        const old = before?.[index]
        if (digit === ' ' && (old === undefined || old === ' ')) return null
        return <RollingDigit key={width - index} digit={digit} old={old !== undefined && old !== digit ? old : undefined} />
      })}
    </span>
  )
}

const RollingDigit: FC<{ digit: string; old?: string }> = ({ digit, old }) => (
  <span css={windowCss}>
    {old !== undefined && (
      <span key={`out-${old}`} css={[digitCss, outCss]}>
        {old === ' ' ? ' ' : old}
      </span>
    )}
    <span key={digit} css={[digitCss, old !== undefined && inCss]}>
      {digit === ' ' ? ' ' : digit}
    </span>
  </span>
)

const ROLL_DURATION = 450

const labelCss = css`
  ${slipCss};
  display: inline-flex;
  align-items: baseline;
  gap: 0.25em;
  padding: 0.1em 0.7em 0.1em 0.6em;
  font-size: 0.8em;
  white-space: nowrap;
  transform: rotate(${TILE_DECK_ROTATION}deg);
  transform-origin: 0 0;
`

const numberCss = css`
  display: inline-flex;
  vertical-align: bottom;
  color: ${wax};
  font-family: ${fellFont};
  font-size: 1.25em;
`

/* The window a digit rolls in */
const windowCss = css`
  position: relative;
  display: inline-block;
  overflow: hidden;
  height: 1.15em;
  line-height: 1.15em;
`

const digitCss = css`
  display: block;
`

const rollOut = keyframes`
  from { transform: translateY(0); }
  to { transform: translateY(-100%); }
`

const rollIn = keyframes`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`

const outCss = css`
  position: absolute;
  inset: 0;
  animation: ${rollOut} ${ROLL_DURATION}ms ease-in forwards;

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`

const inCss = css`
  animation: ${rollIn} ${ROLL_DURATION}ms ease-out;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`
