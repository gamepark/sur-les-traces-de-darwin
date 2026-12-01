import { Locator } from '@gamepark/react-game'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import {
  BeagleSpaceLocator,
  CompassSupplyLocator,
  GuideSupplyLocator,
  JourneyBoardLocator,
  JourneySpaceLocator,
  PublicationSupplyLocator,
  TheoryDeckLocator,
  TheoryDisplayLocator,
  TileDeckLocator
} from './JourneyLocators'
import {
  AdvancedPublicationSlotLocator,
  ClassificationBagLocator,
  DarwinSpaceLocator,
  EnglandAnimalPileLocator,
  EnglandBoardLocator,
  EnglandCharacterPileLocator,
  EnvelopeCountLocator,
  EnvelopeSpaceLocator,
  EnvelopeSupplyLocator
} from './EnglandLocators'
import {
  AnimalSpaceLocator,
  CharacterSpaceLocator,
  ClassificationDrawLocator,
  ClassificationSpaceLocator,
  DarwinTokenSpaceLocator,
  GuideSpaceLocator,
  NotebookLocator,
  PublicationSpaceLocator,
  SurveySpaceLocator,
  TheorySpaceLocator
} from './NotebookLocators'
import { NotebookBandLocator } from './NotebookBandLocator'
import { NotebookReminderLocator } from './NotebookReminderLocator'
import { PublicationCountLocator } from './PublicationCountLocator'
import { StackCountLocator } from './StackCountLocator'
import { TheoryDeckCountLocator } from './TheoryDeckCountLocator'

export const Locators: Partial<Record<LocationType, Locator<PlayerColor, MaterialType, LocationType>>> = {
  [LocationType.JourneyBoard]: new JourneyBoardLocator(),
  [LocationType.TileDeck]: new TileDeckLocator(),
  [LocationType.JourneySpace]: new JourneySpaceLocator(),
  [LocationType.BeagleSpace]: new BeagleSpaceLocator(),
  [LocationType.TheoryDeck]: new TheoryDeckLocator(),
  [LocationType.TheoryDisplay]: new TheoryDisplayLocator(),
  [LocationType.GuideSupply]: new GuideSupplyLocator(),
  [LocationType.CompassSupply]: new CompassSupplyLocator(),
  [LocationType.PublicationSupply]: new PublicationSupplyLocator(),
  [LocationType.Notebook]: new NotebookLocator(),
  [LocationType.AnimalSpace]: new AnimalSpaceLocator(),
  [LocationType.CharacterSpace]: new CharacterSpaceLocator(),
  [LocationType.TheorySpace]: new TheorySpaceLocator(),
  [LocationType.PublicationSpace]: new PublicationSpaceLocator(),
  [LocationType.GuideSpace]: new GuideSpaceLocator(),
  [LocationType.SurveySpace]: new SurveySpaceLocator(),
  [LocationType.DarwinTokenSpace]: new DarwinTokenSpaceLocator(),
  [LocationType.NotebookReminder]: new NotebookReminderLocator(),
  [LocationType.PublicationCount]: new PublicationCountLocator(),
  [LocationType.TheoryDeckCount]: new TheoryDeckCountLocator(),
  [LocationType.StackCount]: new StackCountLocator(),
  [LocationType.NotebookBand]: new NotebookBandLocator(),
  [LocationType.EnglandBoard]: new EnglandBoardLocator(),
  [LocationType.EnglandCharacterPile]: new EnglandCharacterPileLocator(),
  [LocationType.EnglandAnimalPile]: new EnglandAnimalPileLocator(),
  [LocationType.DarwinSpace]: new DarwinSpaceLocator(),
  [LocationType.AdvancedPublicationSlot]: new AdvancedPublicationSlotLocator(),
  [LocationType.EnvelopeSupply]: new EnvelopeSupplyLocator(),
  [LocationType.ClassificationBag]: new ClassificationBagLocator(),
  [LocationType.EnvelopeSpace]: new EnvelopeSpaceLocator(),
  [LocationType.EnvelopeCount]: new EnvelopeCountLocator(),
  [LocationType.ClassificationSpace]: new ClassificationSpaceLocator(),
  [LocationType.ClassificationDraw]: new ClassificationDrawLocator()
}
