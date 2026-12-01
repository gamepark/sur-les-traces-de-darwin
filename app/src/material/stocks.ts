import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'

/** How many tokens the heap of an unlimited supply shows */
const STOCK_SIZE = 10

/**
 * The supplies of Compasses and of Envelopes are unlimited: not in the state of the game, a heap of 10 static tokens,
 * from which a token taken flies (it is created in the notebook) and where an Envelope spent goes back (it is deleted).
 */
export const compassStock = { quantity: STOCK_SIZE, location: { type: LocationType.CompassSupply } }
export const envelopeStock = { quantity: STOCK_SIZE, location: { type: LocationType.EnvelopeSupply } }
