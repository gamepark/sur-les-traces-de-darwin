import { isMaterial, isToLocation, MaterialGameAnimations } from '@gamepark/react-game'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'

export const gameAnimations = new MaterialGameAnimations()

/** A new tile is drawn on the Journey board after each turn, and 3 after a Probe: keep it short */
gameAnimations.configure(isToLocation(LocationType.JourneySpace)).duration(400)
gameAnimations.configure(isMaterial(MaterialType.Beagle)).duration(500)
gameAnimations.configure(isMaterial(MaterialType.Guide)).duration(300)
gameAnimations.configure(isMaterial(MaterialType.Compass)).duration(300)
gameAnimations.defaults().duration(500)
