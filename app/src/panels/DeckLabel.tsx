import { css, keyframes } from '@emotion/react'
import { useRules } from '@gamepark/react-game'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC, useEffect, useRef, useState } from 'react'
import { Trans } from 'react-i18next'
import { slipCss } from '../material/sealStyles'
import { TILE_DECK_ROTATION, tileDeckCoordinates } from '../locators/TableLayout'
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
    <TableAnchor position={{ x: tileDeckCoordinates.x - 3.4, y: tileDeckCoordinates.y + 1.2 }} z={5} css={labelCss}>
      <Trans i18nKey="deck.count" defaults="{n, plural, one {<count/> tile} other {<count/> tiles}}" values={{ n: count }} components={{ count: <RollingNumber value={count} /> }} />
    </TableAnchor>
  )
}

/** A number that rolls like an odometer when it changes: the old one goes up and out, the new one comes in from below */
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
  return (
    <span css={windowCss}>
      {previous !== undefined && (
        <span key={`out-${previous}`} css={[digitCss, outCss]}>
          {previous}
        </span>
      )}
      <span key={value} css={[digitCss, previous !== undefined && inCss]}>
        {value}
      </span>
    </span>
  )
}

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

/* The window the number rolls in */
const windowCss = css`
  position: relative;
  display: inline-block;
  overflow: hidden;
  height: 1.15em;
  line-height: 1.15em;
  vertical-align: bottom;
  color: ${wax};
  font-family: ${fellFont};
  font-size: 1.25em;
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
