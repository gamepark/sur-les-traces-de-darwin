import { faArrowDown } from '@fortawesome/free-solid-svg-icons/faArrowDown'
import { faBookOpen } from '@fortawesome/free-solid-svg-icons/faBookOpen'
import { faXmark } from '@fortawesome/free-solid-svg-icons/faXmark'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { ItemContext, TokenDescription } from '@gamepark/react-game'
import { isMoveItemType, MaterialItem, MaterialMove } from '@gamepark/rules-api'
import { LocationType } from '@gamepark/sur-les-traces-de-darwin/material/LocationType'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Trans } from 'react-i18next'
import { Theory } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import chapter1 from '../images/theories/chapter-1.webp'
import chapter2 from '../images/theories/chapter-2.webp'
import chapter3 from '../images/theories/chapter-3.webp'
import chapter4 from '../images/theories/chapter-4.webp'
import chapter5 from '../images/theories/chapter-5.webp'
import chapter6 from '../images/theories/chapter-6.webp'
import chapter7 from '../images/theories/chapter-7.webp'
import chapter8 from '../images/theories/chapter-8.webp'
import chapter9 from '../images/theories/chapter-9.webp'
import chapter10 from '../images/theories/chapter-10.webp'
import chapter11 from '../images/theories/chapter-11.webp'
import chapter12 from '../images/theories/chapter-12.webp'
import chapter13 from '../images/theories/chapter-13.webp'
import chapter14 from '../images/theories/chapter-14.webp'
import chapter15 from '../images/theories/chapter-15.webp'
import chapter16 from '../images/theories/chapter-16.webp'
import back from '../images/theories/theory-back.webp'
import { theoryBackImage } from './backImages'
import { isFrenchEdition } from './edition'
import { hoveredItemMenuAboveCss } from './hoverMenuCss'
import { TheoryHelp } from './help/TheoryHelp'
import { SealButton } from './SealButton'
import { snapOnViewChange } from './snapOnViewChange'

/**
 * The Theory banners at their printed size (57.6 × 30.2 mm), their right end fading as printed: an irregular shape, so
 * the cardboard shadow is baked in the image (2 mm on each side)
 */
export class TheoryDescription extends TokenDescription {
  getItemExtraCss(item: MaterialItem) {
    return [snapOnViewChange(item), hoveredItemMenuAboveCss]
  }

  width = 6.16
  height = 3.42
  images = {
    [Theory.VariationUnderDomestication]: chapter1,
    [Theory.VariationUnderNature]: chapter2,
    [Theory.StruggleForExistence]: chapter3,
    [Theory.NaturalSelection]: chapter4,
    [Theory.LawsOfVariation]: chapter5,
    [Theory.DifficultiesOnTheory]: chapter6,
    [Theory.MiscellaneousObjections]: chapter7,
    [Theory.Instinct]: chapter8,
    [Theory.Hybridism]: chapter9,
    [Theory.ImperfectionOfTheGeologicalRecord]: chapter10,
    [Theory.GeologicalSuccession]: chapter11,
    [Theory.GeographicalDistribution]: chapter12,
    [Theory.MutualAffinities]: chapter13,
    [Theory.MorphologyAndEmbryology]: chapter14,
    [Theory.Recapitulation]: chapter15,
    [Theory.Conclusion]: chapter16
  }
  backImage = back
  transparency = true

  /** The banners print the titles of the chapters: drawn from the edition of the language played */
  getImage(theory: Theory) {
    return isFrenchEdition() ? frenchChapters[theory] : this.images[theory]
  }

  getImages() {
    return [...Object.values(isFrenchEdition() ? frenchChapters : this.images), theoryBackImage()]
  }

  getBackImage() {
    return theoryBackImage()
  }

  menuAlwaysVisible = true
  help = TheoryHelp

  /**
   * A click on a Theory opens its help. It is taken (on display or on top of a draw pile) with its button, at the left
   * of the banner.
   * With a 7th Theory, each one of the notebook has a single seal to discard it: once pressed, the Theory is chosen, and
   * each draw pile shows a seal to put it underneath. A Theory may also be dragged onto a pile. Two buttons on each of the
   * 7 Theories would cover the whole notebook.
   */
  getItemMenu(item: MaterialItem, context: ItemContext, legalMoves: MaterialMove[]) {
    const moves = legalMoves.filter(isMoveItemType(MaterialType.Theory)).filter((move) => move.itemIndex === context.index)
    const take = moves.find((move) => move.location.type === LocationType.TheorySpace)
    if (take) {
      return (
        <SealButton move={take} x={-2.4} y={0} labelPosition="left" label={<Trans i18nKey="button.take-theory" defaults="Take" />}>
          <FontAwesomeIcon icon={faBookOpen} />
        </SealButton>
      )
    }
    return moves.length ? this.getDiscardMenu(item, context) : undefined
  }

  /** The seal of a Theory of the notebook: choose it to be discarded, or change one's mind */
  getDiscardMenu(item: MaterialItem, context: ItemContext) {
    const theories = context.rules.material(MaterialType.Theory)
    if (!item.selected) {
      return (
        <SealButton
          moves={[...theories.selected().unselectItems(), theories.index(context.index).selectItem()]}
          options={{ transient: true }}
          x={-2.4}
          y={0}
          labelPosition="left"
          label={<Trans i18nKey="button.return-theory" defaults="Discard" />}
        >
          <FontAwesomeIcon icon={faArrowDown} />
        </SealButton>
      )
    }
    return (
      <SealButton
        move={theories.index(context.index).unselectItem()}
        options={{ transient: true }}
        x={-2.4}
        y={0}
        labelPosition="left"
        label={<Trans i18nKey="button.return-theory.cancel" defaults="Cancel" />}
      >
        <FontAwesomeIcon icon={faXmark} />
      </SealButton>
    )
  }
}

export const theoryDescription = new TheoryDescription()

const frenchChapterFiles = import.meta.glob<string>('../images/fr/theories/chapter-*.webp', { eager: true, import: 'default' })

/** The French banners, by chapter: the Theory is the number of its chapter */
const frenchChapters = Object.fromEntries(
  Object.entries(frenchChapterFiles).map(([file, image]) => [Number(file.match(/chapter-(\d+)/)![1]), image])
) as Record<Theory, string>
