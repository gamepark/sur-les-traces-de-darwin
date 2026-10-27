import { css } from '@emotion/react'
import { PlayMoveButton, usePlayerName } from '@gamepark/react-game'
import { MaterialType } from '@gamepark/sur-les-traces-de-darwin/material/MaterialType'
import { Theory } from '@gamepark/sur-les-traces-de-darwin/material/Theory'
import { isCharacter, Tile } from '@gamepark/sur-les-traces-de-darwin/material/Tile'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { MaterialMoveBuilder } from '@gamepark/rules-api'
import { FC, ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { theoryTitle } from '../material/help/labels'
import { animalFacts, characterFacts } from '../material/help/tileFacts'
import { leather } from '../panels/leather'
import { wax } from '../theme/logbook'
import displayMaterialHelp = MaterialMoveBuilder.displayMaterialHelp

/** The naturalist an event concerns: their name in the leather of their notebook */
export const Who: FC<{ player?: PlayerColor }> = ({ player }) => {
  const name = usePlayerName(player)
  return <span css={whoCss} style={player !== undefined ? { color: leather[player] } : undefined}>{name}</span>
}

/** The name of a piece in the journal opens its help: what happened is a click away from what it means */
const HelpLink: FC<{ type: MaterialType; id?: number; children?: ReactNode }> = ({ type, id, children }) => (
  <PlayMoveButton css={linkCss} move={displayMaterialHelp(type, { id })} transient>
    {children}
  </PlayMoveButton>
)

export const TileLink: FC<{ tile: Tile }> = ({ tile }) => {
  const { t } = useTranslation()
  const name = isCharacter(tile) ? characterFacts[tile]?.name : animalFacts[tile]?.name
  return (
    <HelpLink type={MaterialType.Tile} id={tile}>
      {t(`tile.${tile}.name`, name ?? '')}
    </HelpLink>
  )
}

/** The Beagle named in the journal opens its help */
export const BeagleLink: FC<{ children?: ReactNode }> = ({ children }) => (
  <HelpLink type={MaterialType.Beagle} id={undefined}>
    {children}
  </HelpLink>
)

export const TheoryLink: FC<{ theory: Theory }> = ({ theory }) => {
  const { t } = useTranslation()
  return (
    <HelpLink type={MaterialType.Theory} id={theory}>
      {theoryTitle(t, theory)}
    </HelpLink>
  )
}

const whoCss = css`
  font-weight: 700;
`

/** The name in the red of the wax, underlined with dots like a reference; the line underneath fills on hover */
const linkCss = css`
  &&& {
    display: inline;
    margin: 0;
    padding: 0;
    border: 0;
    border-bottom: 0.08em dotted ${wax}99;
    border-radius: 0;
    background: none;
    box-shadow: none;
    color: ${wax};
    font: inherit;
    font-style: italic;
    line-height: inherit;
    text-shadow: none;
    cursor: pointer;
  }

  &&&:hover {
    border-bottom-style: solid;
  }
`
