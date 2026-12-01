import { css } from '@emotion/react'
import { AnimalClass, Ecosystem } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import victoryPoints from '../images/icons/vp-laurel-red.webp'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { PieceLink, TopicLink } from '../material/help/HelpLink'
import { HelpTopic } from '../material/help/helpTopics'
import { InlineImage } from '../material/help/InlineImage'
import { ClassIcon, EcosystemIcon } from '../material/help/LabelIcons'
import { pieceIcons } from '../material/help/PieceIcons'
import { TileIconLink } from '../material/help/TileIconLink'

const sentenceGapCss = css`
  display: block;
  height: 0.5em;
`
/**
 * What the texts of the tutorial draw rather than name: the pieces (<compass/>, <guide/>, <pub/>, <theory/>,
 * <darwin/>), the icons of the tiles (<chart/> or <map/>, <crown/>), the laurel of the rulebook for the victory points
 * (<vp/>), the ecosystems and the classes of the notebook (<oceania/>, <mammal/>…); <strong/>, <em/>, <gap/> between
 * sentences, and the words that open a help (<publicationLink>, <theoryLink>, <darwinLink>, <chartLink>).
 */
export const tutorialIcons = {
  ...pieceIcons(),
  chart: <TileIconLink icon="chart" />,
  map: <TileIconLink icon="chart" />,
  vp: <InlineImage src={victoryPoints} />,
  crown: <TileIconLink icon="crown" />,
  america: <EcosystemIcon ecosystem={Ecosystem.America} />,
  africa: <EcosystemIcon ecosystem={Ecosystem.Africa} />,
  asia: <EcosystemIcon ecosystem={Ecosystem.Asia} />,
  oceania: <EcosystemIcon ecosystem={Ecosystem.Oceania} />,
  bird: <ClassIcon animalClass={AnimalClass.Bird} />,
  mammal: <ClassIcon animalClass={AnimalClass.Mammal} />,
  reptile: <ClassIcon animalClass={AnimalClass.Reptile} />,
  arthropod: <ClassIcon animalClass={AnimalClass.Arthropod} />,
  strong: <strong />,
  em: <em />,
  sup: <sup />,
  gap: <span css={sentenceGapCss} />,
  // Words that open the help they name, in the red of the links of the helps
  chartLink: <TopicLink topic={HelpTopic.TileIcons} />,
  publicationLink: <PieceLink type={MaterialType.Publication} id={1} />,
  theoryLink: <PieceLink type={MaterialType.Theory} />,
  darwinLink: <PieceLink type={MaterialType.DarwinToken} />
}
