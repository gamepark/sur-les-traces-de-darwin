import { css } from '@emotion/react'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons/faArrowLeft'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useRules } from '@gamepark/react-game'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { helpName } from '../material/help/helpNames'
import { fellFont, inkSoft, parchment } from './logbook'

/**
 * The way back to the previous help (validated mockup « Signet de ruban »): a red silk bookmark hanging from the top of
 * the page, in its margin, as in a bound notebook; the name of the help it returns to shows on hover.
 */
export const BackRibbon: FC<{ onClick: () => void }> = ({ onClick }) => {
  const { t } = useTranslation()
  const history = useRules<SurLesTracesDeDarwinRules>()?.game.helpHistory
  const previous = history?.length ? helpName(t, history[history.length - 1]) : undefined
  const label = previous ? t('help.back.to', { defaultValue: 'Back to « {name} »', name: previous }) : t('help.back', 'Back')
  return (
    <button css={ribbonCss} onClick={onClick} aria-label={label}>
      <FontAwesomeIcon icon={faArrowLeft} />
      <span css={labelCss}>{label}</span>
    </button>
  )
}

/* Sized like the framework's own icon, on the scale of the dialog; the ribbon is drawn on ::before, so that its cut does not clip the name */
const ribbonCss = css`
  && {
    position: absolute;
    left: 0.25em;
    top: 0;
    z-index: 100;
    display: flex;
    justify-content: center;
    width: 0.85em;
    height: 2.1em;
    margin: 0;
    padding: 0.45em 0 0;
    border: 0;
    border-radius: 0;
    background: none;
    box-shadow: none;
    color: #f3d9b8;
    font-size: calc(4.6em * var(--gp-scale));
    cursor: pointer;
  }

  &&::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: linear-gradient(90deg, #7a1013, #a3161a 40%, #b81c20 60%, #7a1013);
    clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 84%, 0 100%);
    filter: drop-shadow(0 0.04em 0.06em rgba(0, 0, 0, 0.4));
  }

  && > svg {
    font-size: 0.42em;
    filter: drop-shadow(0 0.04em 0 rgba(0, 0, 0, 0.4));
  }

  &&:hover::before {
    background: linear-gradient(90deg, #8a1416, #b81c20 40%, #d0282c 60%, #8a1416);
  }

  &&:hover > span {
    opacity: 1;
  }
`

/** The name of the help it returns to, beside the top of the ribbon, on hover (offsets in its own, smaller em) */
const labelCss = css`
  position: absolute;
  left: 3.2em;
  top: 1.5em;
  padding: 0.05em 0.35em;
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.15s;
  background: ${parchment};
  color: ${inkSoft};
  box-shadow: 0 0.05em 0.15em rgba(60, 38, 10, 0.3);
  font-family: ${fellFont};
  font-style: italic;
  font-size: 0.32em;
  pointer-events: none;
`
