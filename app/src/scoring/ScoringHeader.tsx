import { css } from '@emotion/react'
import { FC, ReactNode } from 'react'
import { fellFont, wax } from '../theme/logbook'

/**
 * A line header: the icon of the category, then its name. A category that multiplies two things (the Chart: Chart icons ×
 * Compasses) names the second one after its own, with its icon: « Chart × Compasses ».
 */
export const ScoringHeader: FC<{ icon?: string; times?: { icon: string; label: ReactNode }; wide?: boolean; strong?: boolean; children: ReactNode }> = ({
  icon,
  times,
  wide,
  strong,
  children
}) => (
  <span css={[headerCss, strong && strongCss]}>
    <span css={iconBoxCss}>{icon && <img src={icon} alt="" css={[iconCss, wide && wideCss]} />}</span>
    <span>{children}</span>
    {times && (
      <>
        <span css={timesCss}>×</span>
        <img src={times.icon} alt="" css={timesIconCss} />
        <span>{times.label}</span>
      </>
    )}
  </span>
)

const headerCss = css`
  display: flex;
  align-items: center;
  gap: 0.5em;
  text-align: left;
`

const strongCss = css`
  justify-content: flex-end;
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

const timesCss = css`
  font-family: 'Mulish', sans-serif;
  font-weight: 600;
  font-size: 0.8em;
  color: ${wax};
`

/** The Compass has its shadow baked around it: drawn a little larger, it looks as large as the Chart icon */
const timesIconCss = css`
  width: 1.9em;
  height: 1.9em;
  margin: -0.15em -0.25em;
  object-fit: contain;
`
