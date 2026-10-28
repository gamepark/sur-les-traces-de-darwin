import { MaterialDescription } from '@gamepark/react-game'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { journeyBoardDescription, notebookDescription } from './BoardDescriptions'
import { theoryDescription } from './TheoryDescription'
import { tileDescription } from './TileDescription'
import { beagleDescription } from './BeagleDescription'
import { compassDescription, darwinTokenDescription, guideDescription, publicationDescription } from './TokenDescriptions'
import { advancedPublicationDescription, classificationDescription, englandBoardDescription, envelopeDescription } from './ExpansionDescriptions'

export const Material: Partial<Record<MaterialType, MaterialDescription>> = {
  [MaterialType.JourneyBoard]: journeyBoardDescription,
  [MaterialType.Notebook]: notebookDescription,
  [MaterialType.Tile]: tileDescription,
  [MaterialType.Theory]: theoryDescription,
  [MaterialType.Beagle]: beagleDescription,
  [MaterialType.Guide]: guideDescription,
  [MaterialType.Compass]: compassDescription,
  [MaterialType.Publication]: publicationDescription,
  [MaterialType.DarwinToken]: darwinTokenDescription,
  [MaterialType.EnglandBoard]: englandBoardDescription,
  [MaterialType.Envelope]: envelopeDescription,
  [MaterialType.Classification]: classificationDescription,
  [MaterialType.AdvancedPublication]: advancedPublicationDescription
}
