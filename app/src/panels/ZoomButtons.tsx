import { css } from '@emotion/react'
import { GameTableNavigation } from '@gamepark/react-game'
import { FC } from 'react'
import { sealEdge, sealWax, sealWaxHover } from '../material/sealStyles'

/**
 * The zoom buttons of the framework, as two wax seals in a column under the Game Park menu button, at the top right of
 * the screen (the framework lays them in a row at the top left)
 */
export const ZoomButtons: FC = () => <GameTableNavigation css={zoomCss} />

const zoomCss = css`
  && {
    flex-direction: column;
    gap: 0.8em;
    top: 8em;
    left: auto;
    right: 1.4em;
    filter: drop-shadow(0 0.15em 0.2em rgba(40, 25, 8, 0.6));
  }

  && > button {
    font-size: calc(3em * var(--gp-scale));
    border: none;
    border-radius: 0;
    clip-path: ${sealEdge};
    background: ${sealWax};
    color: #f8eedb;
    filter: none;
  }

  && > button:not(:disabled):hover,
  && > button:not(:disabled):focus {
    background: ${sealWaxHover};
  }

  && > button:disabled {
    background: radial-gradient(circle at 38% 32%, #c9b48a, #9c8458 55%, #6f5c3a);
    color: #e9dcc0;
  }
`
