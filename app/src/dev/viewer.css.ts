import { css } from '@emotion/react'
import { fellFont, ink, inkSoft, parchmentDeep, wax } from '../theme/logbook'

/** Styles of the tile viewer (development only) */
export const dialogCss = css`
  width: 92vw;
  height: 88vh;
`

export const contentCss = css`
  display: flex;
  flex-direction: column;
  height: 100%;
  font-size: 2em;
  color: ${ink};
`

export const headerCss = css`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6em;
  padding: 0.8em 1.2em 0.4em;
  font-family: 'Mulish', sans-serif;
  font-weight: 700;
  font-size: 0.85em;

  > h2 {
    margin: 0 auto 0 0;
    font-family: ${fellFont};
    font-weight: 400;
    font-size: 1.6em;
    color: ${wax};
  }

  > button {
    border: 0;
    background: none;
    font-size: 1.2em;
    color: ${wax};
    cursor: pointer;
  }
`

export const toggleCss = css`
  display: inline-flex;
  padding: 0.1em;
  border-radius: 0.4em;
  background: ${parchmentDeep};

  > button {
    border: 0;
    padding: 0.15em 0.7em;
    border-radius: 0.3em;
    background: none;
    font: inherit;
    color: ${inkSoft};
    cursor: pointer;

    &[data-active='true'] {
      background: ${wax};
      color: #fbf2dc;
    }
  }
`

export const summaryCss = css`
  margin: 0 1.2em 0.4em;
  font-family: 'Mulish', sans-serif;
  font-size: 0.75em;
  color: ${wax};

  &[data-ok='true'] {
    color: #2a7a4a;
  }
`

export const listCss = css`
  flex: 1;
  /* A flex child keeps the height of its content unless allowed to shrink: without it, the list cannot scroll */
  min-height: 0;
  overflow: auto;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(17em, 1fr));
  gap: 0.8em;
  padding: 0.4em 1.2em 1.2em;
`

export const entryCss = css`
  display: grid;
  grid-template-columns: 6em 1fr;
  gap: 0.6em;
  padding: 0.5em;
  border-radius: 0.3em;
  background: #fffaf0;
  box-shadow: 0 0.05em 0.15em rgba(60, 38, 10, 0.25);
  font-family: 'Mulish', sans-serif;
  font-size: 0.7em;
  line-height: 1.35;

  &[data-issue='true'] {
    box-shadow: inset 0 0 0 0.12em ${wax};
  }


  h3 {
    margin: 0;
    font-family: ${fellFont};
    font-weight: 400;
    font-size: 1.5em;
    color: ${ink};
  }

  small {
    color: ${inkSoft};
  }
`

export const tagsCss = css`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3em;
  margin: 0.3em 0;

  > span {
    padding: 0 0.5em;
    border-radius: 1em;
    background: ${parchmentDeep};
    font-weight: 700;
  }
`

export const storyCss = css`
  margin: 0.2em 0 0;
  font-family: ${fellFont};
  font-style: italic;
  font-size: 1.1em;
  color: ${inkSoft};
`

export const issueCss = css`
  margin: 0.2em 0 0;
  color: ${wax};
  font-weight: 700;
`
