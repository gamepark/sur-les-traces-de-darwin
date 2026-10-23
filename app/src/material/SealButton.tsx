import { css } from '@emotion/react'
import { ItemMenuButton } from '@gamepark/react-game'
import { ComponentProps, FC } from 'react'

/**
 * The buttons of the table, dressed as red wax seals (the red of the Theory banners) with the icon pressed in, the action
 * written on a slip of paper tucked under the seal. Only the look of the framework's ItemMenuButton changes: the seal is
 * drawn on a pseudo-element, since a clip-path on the button would cut its label.
 */
export const SealButton: FC<ComponentProps<typeof ItemMenuButton>> = (props) => <ItemMenuButton css={sealCss} {...props} />

/** The ragged edge of a wax seal */
const sealEdge =
  'polygon(50% 0%, 61% 6%, 74% 3%, 80% 14%, 93% 18%, 92% 31%, 100% 42%, 94% 53%, 99% 66%, 89% 74%, 86% 88%, 73% 89%, 63% 99%, 51% 93%, 38% 99%, 29% 89%, 15% 88%, 12% 74%, 1% 66%, 6% 53%, 0% 42%, 8% 31%, 7% 18%, 20% 14%, 26% 3%, 39% 6%)'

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
    background: radial-gradient(circle at 38% 32%, #d94a3a, #a3161a 55%, #6d0d10);
    clip-path: ${sealEdge};
  }

  /* The ring pressed in the wax */
  &&::after {
    content: '';
    position: absolute;
    inset: 0.27em;
    border-radius: 50%;
    box-shadow:
      inset 0 0 0 0.06em rgba(255, 210, 170, 0.45),
      inset 0 0.1em 0.2em rgba(0, 0, 0, 0.45);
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
    background: radial-gradient(circle at 38% 32%, #e8604e, #b81c20 55%, #7a1013);
  }

  &&:disabled {
    cursor: default;
  }

  /* The slip of paper under the seal: the shadow of the button flattens it, so the slip goes under the seal by z-index */
  && > span {
    z-index: -1;
    padding: 0.05em 0.5em 0.05em 0.75em;
    background: linear-gradient(180deg, #f8efd9, #e6d6b2);
    color: #3a2a1c;
    font-family: 'IM Fell English', Georgia, serif;
    font-size: 0.85em;
    border-radius: 0;
    box-shadow: 0 0.08em 0.2em rgba(60, 38, 10, 0.45);
    clip-path: polygon(0 0, 100% 4%, 97% 50%, 100% 96%, 0 100%);
  }

  /* On a phone the table is small: the buttons grow, to stay readable and easy to tap */
  @media (pointer: coarse), (max-height: 500px) {
    && {
      font-size: 1.7em;
    }
  }
`
