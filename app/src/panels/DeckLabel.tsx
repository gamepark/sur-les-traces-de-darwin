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
import { mulishFont, wax } from '../theme/logbook'

/**
 * The tiles left in the draw pile (validated mockup « Étiquette de papier »): a slip of paper tucked under the pile,
 * askew like it, across its bottom left corner. The game ends when the last tile is placed on the board: each turn takes
 * one tile from the pile (an Observation puts back as many as it reveals), so a second line tells the turns left to
 * each naturalist (validated mockup « Tours restants » A).
 */
export const DeckLabel: FC = () => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const count = rules.material(MaterialType.Tile).location(LocationType.TileDeck).length
  if (!count) return null
  const turns = Math.ceil(count / rules.players.length)
  return (
    <TableAnchor position={labelPosition} z={5} css={labelCss}>
      <span>
        <Trans i18nKey="deck.count" defaults="{n, plural, one {<count/> tile} other {<count/> tiles}}" values={{ n: count }} components={{ count: <RollingNumber value={count} /> }} />
      </span>
      <span css={turnsCss}>
        {turns === 1 ? (
          <Trans i18nKey="deck.last-turn" defaults="Last turn" />
        ) : (
          <Trans i18nKey="deck.turns" defaults="<count/> turns left" values={{ n: turns }} components={{ count: <span css={turnsNumberCss}>{turns}</span> }} />
        )}
      </span>
    </TableAnchor>
  )
}

/**
 * The slip lies across the bottom left corner of the bottom tile of the draw pile, askew like it: that tile never moves,
 * so the slip stays in place while the pile shrinks. Its top left corner (the anchor) is a little left of and above
 * that corner.
 */
const HALF_TILE = 4.47 / 2
const labelPosition = rotateAround(tileDeckCoordinates, { x: -HALF_TILE - 0.9, y: HALF_TILE - 0.55 }, TILE_DECK_ROTATION)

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
  display: inline-grid;
  justify-items: center;
  row-gap: 0.1em;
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
  font-family: ${mulishFont};
  font-weight: 800;
  font-size: 1.15em;
`

/** The turns left, a size smaller under the tiles */
const turnsCss = css`
  font-size: 0.8em;
`

const turnsNumberCss = css`
  font-family: ${mulishFont};
  font-weight: 800;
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
