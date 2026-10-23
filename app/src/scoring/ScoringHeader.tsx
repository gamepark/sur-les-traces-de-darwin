import { css } from '@emotion/react'
import { FC, ReactNode } from 'react'
import { fellFont, wax } from '../theme/logbook'

/** A line header: the icon of the category, then its name */
export const ScoringHeader: FC<{ icon?: string; wide?: boolean; strong?: boolean; children: ReactNode }> = ({ icon, wide, strong, children }) => (
  <span css={[headerCss, strong && strongCss]}>
    <span css={iconBoxCss}>{icon && <img src={icon} alt="" css={[iconCss, wide && wideCss]} />}</span>
    <span>{children}</span>
  </span>
)

const headerCss = css`
  display: flex;
  align-items: center;
  gap: 0.5em;
  text-align: left;
`

const strongCss = css`
  font-family: ${fellFont};
  font-size: 1.2em;
  color: ${wax};
`

const iconBoxCss = css`
  display: inline-grid;
  place-items: center;
  width: 2em;
  height: 1.6em;
  flex-shrink: 0;
`

const iconCss = css`
  max-width: 1.6em;
  max-height: 1.6em;
  object-fit: contain;
`

const wideCss = css`
  max-width: 2em;
`

