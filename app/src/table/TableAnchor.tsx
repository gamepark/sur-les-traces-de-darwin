import { css } from '@emotion/react'
import { useRules } from '@gamepark/react-game'
import { XYCoordinates } from '@gamepark/rules-api'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC, HTMLAttributes } from 'react'
import { isCorrespondences } from '../expansion'
import { tablePosition } from '../locators/TableLayout'

/**
 * Lays its content on the table at the given coordinates (its top left corner), in table em, just above the material:
 * low enough for a piece flying to a notebook to pass over it.
 * The styles given to the anchor apply to its inner wrapper, so that a font size does not move it.
 */
export const TableAnchor: FC<{ position: XYCoordinates; z?: number } & HTMLAttributes<HTMLDivElement>> = ({ position, z, children, ...props }) => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  return (
    <div css={anchorCss} style={{ ...tablePosition(position, rules.players.length, isCorrespondences(rules)), ...(z !== undefined && { transform: `translateZ(${z}em)` }) }}>
      <div {...props}>{children}</div>
    </div>
  )
}

const anchorCss = css`
  position: absolute;
  transform: translateZ(1em);
`
