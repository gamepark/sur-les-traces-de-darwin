import { css, Global, keyframes } from '@emotion/react'
import { useResultText, useRules } from '@gamepark/react-game'
import { MaterialRules, rankPlayers } from '@gamepark/rules-api'
import { FC, ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { Trans } from 'react-i18next'
import { COUNT_END, lineTime, REVEAL_DURATION, ROLL_DURATION, SLIDE_DURATION, useCountStart } from './countClock'

/**
 * The end of the game counted in suspense (validated mockup « La course »): the result window opens at once, its lines
 * appear one by one, and the total of each naturalist climbs as each line is added. The headers of the game and of the
 * window keep the winner for the end of the count.
 * The naturalists are not ranked before the end of the count: their columns follow the turn order and the medals wait, then
 * the columns slide to their rank (see rankingCss). A window opened again after the count shows everything at once.
 */
/**
 * A cell of a category line (its header, or the points of the naturalist at the given seat): hidden until its line comes.
 * The seat and the line are written on the cell, for the columns to be put back in the turn order during the count.
 */
export const CountLine: FC<{ line: number; seat?: number; children: ReactNode }> = ({ line, seat, children }) => {
  const start = useCountStart()
  const delay = useMemo(() => (start === undefined ? undefined : lineTime(line) - (Date.now() - start)), [start, line])
  const marks = seat === undefined ? { 'data-label': line } : { 'data-seat': seat, 'data-line': line }
  if (delay === undefined) return <span css={hiddenCss} {...marks}>{children}</span>
  if (delay < -REVEAL_DURATION) return <span {...marks}>{children}</span>
  return (
    <span css={revealCss} style={{ animationDelay: `${delay}ms` }} {...marks}>
      {children}
    </span>
  )
}

/** The total of a naturalist: it climbs to the sum of the lines shown, line after line */
export const CountTotal: FC<{ lines: number[] }> = ({ lines }) => {
  const start = useCountStart()
  const sums = lines.map((_, line) => lines.slice(0, line + 1).reduce((sum, value) => sum + value, 0))
  const [value, setValue] = useState(0)
  const current = useRef(0)
  useEffect(() => {
    if (start === undefined) return
    const now = Date.now() - start
    // A window opened again during or after the count: the lines already shown are counted at once
    current.current = sums.filter((_, line) => lineTime(line) <= now).pop() ?? 0
    setValue(current.current)
    let frame: number | undefined
    const roll = (to: number) => {
      const from = current.current
      const begin = Date.now()
      const step = () => {
        const k = Math.min(1, (Date.now() - begin) / ROLL_DURATION)
        current.current = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)))
        setValue(current.current)
        if (k < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    }
    const timeouts = sums.flatMap((sum, line) => (lineTime(line) > now ? [setTimeout(() => roll(sum), lineTime(line) - now)] : []))
    return () => {
      timeouts.forEach(clearTimeout)
      if (frame !== undefined) cancelAnimationFrame(frame)
    }
    // The lines of a finished game do not change: the count only waits for its start
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start])
  return <>{value}</>
}

/** The result in the headers of the game and of the window: a neutral line while the points are counted, then who wins */
export const CountResultHeader: FC = () => {
  const result = useResultText()
  const rules = useRules<MaterialRules>()!
  const start = useCountStart()
  // The columns slide to their rank once the points are counted; the winner is told once they are in place.
  // Both are read on the clock: a result shown after its count (a finished game opened again) is ranked and told at once,
  // and the columns are never moved before the count starts, so that they never slide behind the loading screen.
  const [, refresh] = useState(0)
  useEffect(() => {
    if (start === undefined) return
    const left = COUNT_END - (Date.now() - start)
    if (left + SLIDE_DURATION < 0) return
    const timeouts = [left, left + SLIDE_DURATION].map((delay) => setTimeout(() => refresh((tick) => tick + 1), Math.max(0, delay)))
    return () => timeouts.forEach(clearTimeout)
  }, [start])
  const elapsed = start === undefined ? undefined : Date.now() - start
  const ranked = elapsed === undefined || elapsed >= COUNT_END
  const told = elapsed !== undefined && elapsed >= COUNT_END + SLIDE_DURATION
  return (
    <>
      <Global styles={rankingCss(rules, ranked)} />
      {told ? result : <Trans i18nKey="score.counting" defaults="The voyage is over: counting the points…" />}
    </>
  )
}

const reveal = keyframes`
  from { opacity: 0; transform: translateY(0.3em); }
  to { opacity: 1; transform: none; }
`

const revealCss = css`
  display: inline-block;
  animation: ${reveal} ${REVEAL_DURATION}ms ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

const hiddenCss = css`
  display: inline-block;
  opacity: 0;
`

/**
 * The framework sorts the columns of the result table by rank and draws the medals at once. While the points are counted,
 * each column is moved to the place of its naturalist in the turn order, a whole number of column widths away; at the end
 * of the count the columns slide to their rank, then the medals appear.
 * The cells of a naturalist are marked with their seat. The cells of the framework at the top of their column (the avatar,
 * and the game points of a ranked game) are the up to 3 cells before their first line; the names of the lines are marked
 * too, so that they are never taken for them.
 */
const MAX_SEATS = 5

const topOf = (first: string) =>
  `div:not(:has([data-seat], [data-label])):is(:has(+ div > ${first}), :has(+ div + div > ${first}), :has(+ div + div + div > ${first}))`

const rankingCss = (rules: MaterialRules, ranked: boolean) => {
  const order = [...rules.players].sort((a, b) => rankPlayers(rules, a, b))
  return css`
    ${rules.players
      .slice(0, MAX_SEATS)
      .map(
        (player, seat) => `
          div:has(> [data-seat='${seat}']),
          ${topOf(`[data-seat='${seat}'][data-line='0']`)} {
            transform: translateX(${ranked ? 0 : (seat - order.indexOf(player)) * 100}%);
            transition: transform ${SLIDE_DURATION}ms ease-in-out;
          }
        `
      )
      .join('')}

    ${topOf("[data-seat][data-line='0']")} > div > svg {
      opacity: ${ranked ? 1 : 0};
      transition: opacity 400ms ${ranked ? SLIDE_DURATION : 0}ms;
    }

    @media (prefers-reduced-motion: reduce) {
      div:has(> [data-seat]) {
        transition: none;
      }
    }
  `
}
