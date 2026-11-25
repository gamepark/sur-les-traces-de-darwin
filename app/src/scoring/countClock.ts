import { useSyncExternalStore } from 'react'

/**
 * The clock of the count of the end of the game (see ScoreCount): every piece of the count reads it, so that they stay
 * together. It starts the first time the count is shown once the loading screen is gone (see App). A game already over when
 * it is shown (a page reloaded, a finished game opened again) skips the count: its result is shown at once.
 */
let displayed = false
let start: number | undefined
const listeners = new Set<() => void>()

/** The loading screen is gone: the count may start, unless the game was over already */
export const countMayStart = (over: boolean) => {
  if (displayed) return
  displayed = true
  if (over) start = Date.now() - COUNT_END - SLIDE_DURATION
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** When the count started, or undefined while the loading screen still hides it */
export const useCountStart = () => {
  const ready = useSyncExternalStore(subscribe, () => displayed)
  if (!ready) return undefined
  start ??= Date.now()
  return start
}

/** The category lines of the score: Discoveries, Chart, Publications, Theories, then the Darwin token or Classifications */
export const CATEGORY_LINES = 5

const FIRST_LINE = 800
const LINE_INTERVAL = 1300
export const REVEAL_DURATION = 600
export const ROLL_DURATION = 900
/** A breath between the last total and the name of the winner */
const LAST_PAUSE = 700

export const lineTime = (line: number) => FIRST_LINE + line * LINE_INTERVAL
export const COUNT_END = lineTime(CATEGORY_LINES - 1) + ROLL_DURATION + LAST_PAUSE
/** The columns slide to their rank after the count, then the winner is told */
export const SLIDE_DURATION = 900
