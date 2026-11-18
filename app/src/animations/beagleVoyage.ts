import { css, keyframes } from '@emotion/react'
import { Animation, ItemContext } from '@gamepark/react-game'
import { Coordinates, MaterialMove, MaterialRules, MoveItem } from '@gamepark/rules-api'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { BEAGLE_SPACES } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/JourneyHelper'
import { getBeagleCorner, getBeagleSpaceCoordinates, JOURNEY_ROTATION } from '../locators/TableLayout'

const side = (space: number) => Math.floor(space / 3)

/** The time the Beagle takes to turn round a corner, as the time it takes to sail that far (em) */
const TURN_LENGTH = 2

/**
 * The height the Beagle sails at (em): above the draw piles of Theories it brushes past at the top right corner (they
 * rise to 0.6 em), while it rests at 0.5 em on its spaces. Seen from above, the change of height does not show.
 */
const SAIL_HEIGHT = 2

/** A stop of the Beagle on its way: where it is, and its heading, not reduced to one turn */
type Stop = { coordinates: Coordinates; heading: number }

/**
 * The way of the Beagle to its new space: from where, in which direction (1 forward, -1 back), how many spaces, how
 * many corners rounded. Forward on a Voyage (1 to 3 spaces), one space back or forward with a Guide.
 */
export const getBeagleSail = (rules: MaterialRules, move: MoveItem) => {
  const from = rules.material(MaterialType.Beagle).getItem(0).location.x!
  const forward = (move.location.x! - from + BEAGLE_SPACES) % BEAGLE_SPACES
  const step = forward === BEAGLE_SPACES - 1 ? -1 : 1
  const steps = step === 1 ? forward : 1
  let corners = 0
  for (let i = 0, space = from; i < steps; i++, space = (space + step + BEAGLE_SPACES) % BEAGLE_SPACES) {
    if (side((space + step + BEAGLE_SPACES) % BEAGLE_SPACES) !== side(space)) corners++
  }
  return { from, step, steps, corners }
}

/** The time the Beagle takes to sail one space, and to turn round a corner (ms) */
export const SAIL_SPACE_DURATION = 400
export const SAIL_CORNER_DURATION = 300

/**
 * The stops of the Beagle from its space to the next one: the spaces it sails by, and each corner it rounds twice, on
 * arrival then once turned a quarter
 */
const getStops = (context: ItemContext, move: MoveItem): Stop[] => {
  const { from, step, steps } = getBeagleSail(context.rules, move)
  let heading = side(from) * 90 + JOURNEY_ROTATION
  const stops: Stop[] = [{ coordinates: getBeagleSpaceCoordinates(from, context), heading }]
  for (let i = 0, space = from; i < steps; i++) {
    const next = (space + step + BEAGLE_SPACES) % BEAGLE_SPACES
    if (side(next) !== side(space)) {
      const corner = getBeagleCorner(step === 1 ? side(space) : side(next), context)
      stops.push({ coordinates: corner, heading })
      heading += step * 90
      stops.push({ coordinates: corner, heading })
    }
    stops.push({ coordinates: getBeagleSpaceCoordinates(next, context), heading })
    space = next
  }
  return stops
}

/**
 * The Beagle sails round the board along the arrows: straight on to a corner, it turns there, then sails on along the
 * next side; never across the grid. Its own keyframes, flat, at an even speed: each leg lasts as long as it is long, a
 * turn as long as TURN_LENGTH. The heading turns a quarter forward at a corner, never three quarters back. Drawn as on
 * its spaces: turned about (rotateY), see BeagleSpaceLocator.
 * The framework asks every item drawn for its animation: only the Beagle moves, the others stay still.
 */
export const beagleVoyage = (context: ItemContext, animation: Animation<MaterialMove>) => {
  const move = animation.move as MoveItem
  if (context.type !== move.itemType || context.index !== move.itemIndex) return undefined
  const stops = getStops(context, move)
  const legs = stops.slice(1).map((stop, i) => Math.hypot(stop.coordinates.x - stops[i].coordinates.x, stop.coordinates.y - stops[i].coordinates.y) || TURN_LENGTH)
  const total = legs.reduce((sum, length) => sum + length, 0)
  let sailed = 0
  const frames = stops.map(({ coordinates: { x, y }, heading }, i) => {
    if (i > 0) sailed += legs[i - 1]
    const transform = `translate(-50%, -50%) translate3d(${x}em, ${y}em, ${SAIL_HEIGHT}em) rotateZ(${heading}deg) rotateY(180deg)`
    return `${((sailed / total) * 100).toFixed(2)}% { transform: ${transform}; }`
  })
  return css`
    > * {
      animation: ${keyframes`${frames.join('\n')}`} ${animation.duration}s linear forwards;
    }
  `
}
