import { css } from '@emotion/react'
import { AnimalClass, Ecosystem } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import discovery from '../images/icons/discovery.webp'
import { discoveryIcons } from '../material/help/discoveryIcons'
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
 * <darwin/>), the icons of the tiles (<chart/>, <crown/>), the laurels of the Discoveries (<laurel/>, <laurel2/>), the
 * ecosystems and the classes of the notebook (<oceania/>, <mammal/>…); <strong/>, <em/>, and <gap/> between sentences.
 */
export const tutorialIcons = {
  ...pieceIcons(),
  chart: <TileIconLink icon="chart" />,
  crown: <TileIconLink icon="crown" />,
  laurel: <InlineImage src={discovery} />,
  laurel2: <InlineImage src={discoveryIcons[2]} />,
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
  gap: <span css={sentenceGapCss} />
}
