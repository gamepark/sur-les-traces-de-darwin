import { MaterialLogProps } from '@gamepark/react-game'
import { MoveItem } from '@gamepark/rules-api'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Theory } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import { Memory } from '@gamepark/sur-les-traces-de-darwin/rules/Memory'
import { FC } from 'react'
import { Trans } from 'react-i18next'
import { TheoryLink } from '../LogLinks'
import { rulesOf } from '../logHelpers'
import { TheoryThumb } from '../thumbs'

/** A Theory developed, from the display or from the top of the draw pile: laid face up in the notebook, it is known by all */
export const TheoryLog: FC<MaterialLogProps<MoveItem>> = ({ move, context }) => {
  const theory = rulesOf(context.game).material(MaterialType.Theory).getItem<Theory>(move.itemIndex).id ?? (move.reveal?.id as Theory | undefined)
  if (theory === undefined) return <Trans i18nKey="log.theory.deck" defaults="<b>Develops</b> the Theory on top of a draw pile" components={{ b: <b /> }} />
  return (
    <>
      <TheoryThumb theory={theory} />
      <span>
        <Trans i18nKey="log.theory" defaults="<b>Develops</b> <theory/>" components={{ b: <b />, theory: <TheoryLink theory={theory} /> }} />
      </span>
    </>
  )
}

/** A 7th Theory: one goes back under the draw pile (p. 10) */
export const ReturnTheoryLog: FC<MaterialLogProps<MoveItem>> = ({ move, context }) => {
  const theory = rulesOf(context.game).material(MaterialType.Theory).getItem<Theory>(move.itemIndex).id
  return (
    <>
      <TheoryThumb theory={theory} />
      <span>
        <Trans i18nKey="log.theory.return" defaults="<b>Returns the Theory</b> <theory/>" components={{ b: <b />, theory: <TheoryLink theory={theory} /> }} />
      </span>
    </>
  )
}

/**
 * Emma Darwin (Correspondances rules p. 8): told once the swap is over, on the Theory put on display in the place of the
 * one taken
 */
export const SwapTheoryLog: FC<MaterialLogProps<MoveItem>> = ({ move, context }) => {
  const rules = rulesOf(context.game)
  const theories = rules.material(MaterialType.Theory)
  const given = theories.getItem<Theory>(move.itemIndex).id
  const taken = theories.getItem<Theory>(rules.remind<number>(Memory.SwapTaken)).id
  return (
    <>
      <TheoryThumb theory={taken} />
      <span>
        <Trans
          i18nKey="log.theory.swap"
          defaults="<b>Swaps</b> <given/> for <taken/>"
          components={{ b: <b />, taken: <TheoryLink theory={taken} />, given: <TheoryLink theory={given} /> }}
        />
      </span>
    </>
  )
}
