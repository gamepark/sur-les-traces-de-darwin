import { css } from '@emotion/react'
import { AnimalClass, Ecosystem } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { FC } from 'react'
import class1 from '../../images/icons/class-bird.webp'
import class2 from '../../images/icons/class-mammal.webp'
import class3 from '../../images/icons/class-reptile.webp'
import class4 from '../../images/icons/class-arthropod.webp'
import ecosystem1 from '../../images/icons/ecosystem-1.webp'
import ecosystem2 from '../../images/icons/ecosystem-2.webp'
import ecosystem3 from '../../images/icons/ecosystem-3.webp'
import ecosystem4 from '../../images/icons/ecosystem-4.webp'

/** The continents and the class silhouettes printed in the notebook, cut from its image */
const ecosystemImages: Record<Ecosystem, string> = {
  [Ecosystem.America]: ecosystem1,
  [Ecosystem.Africa]: ecosystem2,
  [Ecosystem.Asia]: ecosystem3,
  [Ecosystem.Oceania]: ecosystem4
}

const classImages: Record<AnimalClass, string> = {
  [AnimalClass.Bird]: class1,
  [AnimalClass.Mammal]: class2,
  [AnimalClass.Reptile]: class3,
  [AnimalClass.Arthropod]: class4
}

export const EcosystemIcon: FC<{ ecosystem: Ecosystem }> = ({ ecosystem }) => (
  <img src={ecosystemImages[ecosystem]} alt="" css={[labelIconCss, ecosystem === Ecosystem.America && americaCss]} />
)

export const ClassIcon: FC<{ animalClass: AnimalClass }> = ({ animalClass }) => <img src={classImages[animalClass]} alt="" css={labelIconCss} />

/* The framework shrinks the images of a help text: && passes it */
const labelIconCss = css`
  && {
    height: 1.2em;
    width: auto;
    top: 0;
    vertical-align: middle;
  }
`

/** The Americas are tall, their weight at the top: a little larger and lower, to look centred */
const americaCss = css`
  && {
    height: 1.4em;
    margin: -0.1em 0;
    translate: 0 0.08em;
  }
`
