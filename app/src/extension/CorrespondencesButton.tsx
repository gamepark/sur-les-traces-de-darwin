import { css } from '@emotion/react'
import { RulesDialog, useRules } from '@gamepark/react-game'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC, useState } from 'react'
import { Trans } from 'react-i18next'
import { isCorrespondences } from '../expansion'
import envelope from '../images/icons/envelope.webp'
import { fellFont, wax } from '../theme/logbook'
import { CorrespondencesPopup } from './CorrespondencesPopup'

/**
 * In a game with Correspondances, a parchment label at the bottom right of the screen opens again the window of the expansion,
 * shown once at the start of the game
 */
export const CorrespondencesButton: FC = () => {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const [open, setOpen] = useState(false)
  if (!isCorrespondences(rules)) return null
  return (
    <>
      <button type="button" css={buttonCss} onClick={() => setOpen(true)}>
        <img src={envelope} alt="" css={iconCss} />
        <Trans i18nKey="extension.correspondences.button" defaults="Correspondence expansion" />
      </button>
      <RulesDialog open={open} close={() => setOpen(false)} css={dialogCss}>
        <div css={contentCss}>
          <CorrespondencesPopup />
        </div>
      </RulesDialog>
    </>
  )
}

/** A parchment label edged with wax, like the windows of the game: plain to see, quieter than the action seals */
const buttonCss = css`
  position: fixed;
  right: 1.4em;
  bottom: 1.4em;
  display: flex;
  align-items: center;
  gap: 0.45em;
  padding: 0.3em 0.8em 0.3em 0.55em;
  border: 0.08em solid ${wax};
  border-radius: 0.5em;
  background: linear-gradient(180deg, #faf0d7, #ead8ae);
  color: ${wax};
  font-family: ${fellFont};
  font-size: calc(2.8em * var(--gp-scale));
  box-shadow: 0 0.1em 0.3em rgba(40, 25, 8, 0.45);
  cursor: pointer;
  transition: transform 0.1s;

  &:hover,
  &:focus-visible {
    transform: scale(1.04);
    background: linear-gradient(180deg, #fff6e2, #f0dfb8);
  }
`

/* The framework shrinks the images of a text: && passes it */
const iconCss = css`
  && {
    width: 1.4em;
    height: auto;
  }
`

/* As wide as the window shown at the start of the game (see the theme) */
const dialogCss = css`
  width: min(92dvw, 125em);
`

const contentCss = css`
  font-size: 2.4em;
  max-height: 85dvh;
  overflow-y: auto;
  padding: 0.6em 0.7em 0.5em;
`
