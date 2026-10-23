import { css } from '@emotion/react'
import { ItemMenuButton } from '@gamepark/react-game'
import { ComponentProps, FC } from 'react'
import { sealEdge, sealRing, sealWax, sealWaxHover, slipCss } from './sealStyles'

/**
 * The buttons of the table, dressed as red wax seals (the red of the Theory banners) with the icon pressed in, the action
 * written on a slip of paper tucked under the seal. Only the look of the framework's ItemMenuButton changes: the seal is
 * drawn on a pseudo-element, since a clip-path on the button would cut its label.
 */
export const SealButton: FC<ComponentProps<typeof ItemMenuButton>> = (props) => <ItemMenuButton css={sealCss} {...props} />

const sealCss = css`
  /* Every size is a share of the seal's font size, so that the whole button grows on a phone */
  && {
    width: 1.7em;
    height: 1.7em;
    border: none;
    border-radius: 50%;
    padding: 0;
    background: none;
    color: #f3c9a0;
    font-size: 1em;
    filter: drop-shadow(0 0.08em 0.1em rgba(0, 0, 0, 0.5));
  }

  &&::before {
    content: '';
    position: absolute;
    inset: 0;
    background: ${sealWax};
    clip-path: ${sealEdge};
  }

  /* The ring pressed in the wax */
  &&::after {
    content: '';
    position: absolute;
    inset: 0.27em;
    border-radius: 50%;
    box-shadow: ${sealRing};
  }

  && > svg {
    font-size: 0.8em;
  }

  && > svg,
  && > img {
    position: relative;
    z-index: 1;
    filter: drop-shadow(0 -0.04em 0 rgba(0, 0, 0, 0.5));
  }

  &&:hover::before {
    background: ${sealWaxHover};
  }

  &&:disabled {
    cursor: default;
  }

  /* The slip of paper under the seal: the shadow of the button flattens it, so the slip goes under the seal by z-index */
  && > span {
    z-index: -1;
    border-radius: 0;
    ${slipCss};
  }

  /* On a phone the table is small: the buttons grow, to stay readable and easy to tap */
  @media (pointer: coarse), (max-height: 500px) {
    && {
      font-size: 1.7em;
    }
  }
`
