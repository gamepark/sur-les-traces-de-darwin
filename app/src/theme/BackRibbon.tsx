import { css } from '@emotion/react'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons/faArrowLeft'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'

/**
 * The way back to the previous help (validated mockup « Signet de ruban »): a red silk bookmark hanging from the top of
 * the page, in its margin, as in a bound notebook.
 */
export const BackRibbon: FC<{ onClick: () => void }> = ({ onClick }) => {
  const { t } = useTranslation()
  return (
    <button css={ribbonCss} onClick={onClick} aria-label={t('help.back', 'Back')}>
      <FontAwesomeIcon icon={faArrowLeft} />
    </button>
  )
}

/* Sized like the framework's own icon, on the scale of the dialog; the ribbon is drawn on ::before, so that its cut does not clip the icon's shadow */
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
`
