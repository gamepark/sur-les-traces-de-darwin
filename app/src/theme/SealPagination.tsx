import { css } from '@emotion/react'
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons/faChevronLeft'
import { faChevronRight } from '@fortawesome/free-solid-svg-icons/faChevronRight'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { DialogNavigationProps } from '@gamepark/react-game'
import { FC } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { sealEdge, sealRing, sealWax, sealWaxHover, slipCss } from '../material/sealStyles'
import { fellFont, ink, inkSoft, wax } from './logbook'

/**
 * The pagination of the help dialogs (validated mockup « Cachets de cire »): the wax seals of the table, their slip of
 * paper beside them, and the folio in the middle.
 */
export const SealPagination: FC<DialogNavigationProps> = ({ onPrevious, onNext, currentIndex, total }) => {
  const { t } = useTranslation()
  return (
    <div css={barCss}>
      <button css={buttonCss} onClick={onPrevious} disabled={!onPrevious}>
        <span css={sealCss}>
          <FontAwesomeIcon icon={faChevronLeft} />
        </span>
        <span css={[slipCss, labelCss]}>{t('help.previous', 'Previous')}</span>
      </button>
      <span css={folioCss}>
        <Trans i18nKey="help.folio" defaults="{index} <i>of</i> {total}" values={{ index: currentIndex + 1, total }} />
      </span>
      <button css={buttonCss} onClick={onNext} disabled={!onNext}>
        <span css={[slipCss, labelCss, nextLabelCss]}>{t('help.next', 'Next')}</span>
        <span css={sealCss}>
          <FontAwesomeIcon icon={faChevronRight} />
        </span>
      </button>
    </div>
  )
}

const barCss = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.35em 1em;
  border-top: 0.04em solid ${wax}40;
  font-size: 2.8em;
  color: ${ink};
`

/* The dialog dresses every button: the seal is drawn by its spans instead */
const buttonCss = css`
  && {
    display: inline-flex;
    align-items: center;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: none;
    box-shadow: none;
    text-shadow: none;
    color: ${ink};
    font-size: 1em;
    cursor: pointer;
  }

  &&:hover:not(:disabled) > span::before {
    background: ${sealWaxHover};
  }

  &&:disabled {
    cursor: default;
    opacity: 0.35;
    filter: grayscale(0.6);
  }
`

const sealCss = css`
  position: relative;
  z-index: 1;
  display: inline-grid;
  place-items: center;
  width: 1.7em;
  height: 1.7em;
  color: #f3c9a0;
  filter: drop-shadow(0 0.08em 0.1em rgba(0, 0, 0, 0.5));

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: ${sealWax};
    clip-path: ${sealEdge};
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0.27em;
    border-radius: 50%;
    box-shadow: ${sealRing};
  }

  > svg {
    font-size: 0.6em;
  }
`

const labelCss = css`
  margin-left: -0.35em;
`

/** On the right, the slip comes out of the other side of the seal */
const nextLabelCss = css`
  margin: 0 -0.35em 0 0;
  padding: 0.05em 0.75em 0.05em 0.5em;
  clip-path: polygon(0 4%, 100% 0, 100% 100%, 0 96%, 3% 50%);
`

const folioCss = css`
  font-family: ${fellFont};
  font-size: 1.05em;

  i {
    color: ${inkSoft};
  }
`
