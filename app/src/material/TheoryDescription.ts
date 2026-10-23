import { ItemContext, TokenDescription } from '@gamepark/react-game'
import { isMoveItemType, MaterialMove } from '@gamepark/rules-api'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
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

export class TheoryDescription extends TokenDescription {
  width = 6.24
  height = 3.41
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

  /** A Theory has a single possible move: taken on the notebook, or returned under the draw pile */
  canShortClick(move: MaterialMove, context: ItemContext) {
    return isMoveItemType(MaterialType.Theory)(move) && move.itemIndex === context.index
  }
}

export const theoryDescription = new TheoryDescription()
