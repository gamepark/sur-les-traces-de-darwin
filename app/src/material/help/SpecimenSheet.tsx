import { css } from '@emotion/react'
import { FC, ReactNode } from 'react'
import { fellFont, ink, inkSoft, wax } from '../../theme/logbook'

/**
 * The help of the game as a specimen sheet (validated mockup, direction A): the name and its subtitle, the badges, the
 * actions the player can play on the item, then
 * sections read from top to bottom, and the story of the specimen at the foot. Each help fills these parts.
 */
export const SpecimenSheet: FC<{
  title: ReactNode
  subtitle?: ReactNode
  badges?: ReactNode
  actions?: ReactNode
  story?: ReactNode
  children?: ReactNode
  className?: string
}> = ({
  className,
  title,
  subtitle,
  badges,
  actions,
  story,
  children
}) => (
  <div css={sheetCss} className={className}>
    <h2 css={titleCss}>{title}</h2>
    {subtitle && <div css={subtitleCss}>{subtitle}</div>}
    {badges && <div css={badgesCss}>{badges}</div>}
    {actions}
    {children}
    {story && <p css={storyCss}>{story}</p>}
  </div>
)

/** A section: its title in red small caps, its lines under a thin rule */
export const SheetSection: FC<{ title: ReactNode; children?: ReactNode }> = ({ title, children }) => (
  <section>
    <h3 css={sectionCss}>{title}</h3>
    <ul css={linesCss}>{children}</ul>
  </section>
)

/** A line: an icon, the rule, and what it means now in the game, in grey */
export const SheetLine: FC<{ icon?: ReactNode; now?: ReactNode; children?: ReactNode }> = ({ icon, now, children }) => (
  <li css={lineCss}>
    <span css={lineIconCss} data-line-icon>
      {icon}
    </span>
    <span>
      {children}
      {now && <span css={nowCss}>{now}</span>}
    </span>
  </li>
)

/** A pill under the title; inline, a smaller one that keeps the height of the line of text */
export const Badge: FC<{ icon?: ReactNode; inline?: boolean; children?: ReactNode }> = ({ icon, inline, children }) => (
  <span css={[badgeCss, inline && inlineBadgeCss]}>
    {icon}
    {children}
  </span>
)

/** A small picture of the material, in a square box so that any shape keeps its proportions */
export const SheetIcon: FC<{ src: string; round?: boolean; oval?: boolean }> = ({ src, round, oval }) => <img src={src} alt="" css={[iconCss, round && roundCss, oval && ovalCss]} />

const sheetCss = css`
  min-width: 26em;
  max-width: 34em;
  color: ${ink};
  font-family: 'Mulish', sans-serif;
`

const titleCss = css`
  margin: 0;
  padding-right: 1.4em;
  font-family: ${fellFont};
  font-weight: 400;
  font-size: 2.6em;
  line-height: 1;
  color: ${ink};
`

const subtitleCss = css`
  margin: 0.3em 0 0.7em;
  font-family: ${fellFont};
  font-style: italic;
  font-size: 1.3em;
  color: ${inkSoft};
`

const badgesCss = css`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5em;
  margin-bottom: 0.6em;
`

const badgeCss = css`
  display: inline-flex;
  align-items: center;
  gap: 0.35em;
  padding: 0.3em 0.7em 0.3em 0.45em;
  border-radius: 1em;
  background: #fffaf0;
  box-shadow: inset 0 0 0 0.07em #c9a98a;
  font-weight: 700;
  font-size: 0.95em;

  svg {
    color: ${wax};
  }
`

const inlineBadgeCss = css`
  gap: 0.2em;
  padding: 0 0.45em 0 0.3em;
  border-radius: 0.8em;
  font-size: 0.8em;
  line-height: 1.4;
  vertical-align: middle;
  translate: 0 -0.05em;

  img {
    max-height: 1.1em;
  }
`

const sectionCss = css`
  margin: 1em 0 0.4em;
  padding-bottom: 0.1em;
  border-bottom: 0.07em solid #c9a98a;
  font-family: ${fellFont};
  font-variant: small-caps;
  font-weight: 400;
  font-size: 1.35em;
  color: ${wax};
`

const linesCss = css`
  margin: 0;
  padding: 0;
  list-style: none;

  /* No line of the section has an icon: a bullet instead */
  &:not(:has([data-line-icon]:not(:empty))) [data-line-icon] {
    width: 0.6em;
    &::before {
      content: '•';
      color: ${wax};
    }
  }
`

const lineCss = css`
  display: flex;
  gap: 0.55em;
  align-items: baseline;
  margin-bottom: 0.3em;
  font-size: 1.05em;
  line-height: 1.45;
`

const lineIconCss = css`
  flex: none;
  width: 1.3em;
  display: inline-flex;
  justify-content: center;
  align-self: flex-start;
  margin-top: 0.1em;
`

/* What the line means now in the game, on its own line under the rule */
const nowCss = css`
  display: block;
  color: ${inkSoft};
  font-size: 0.9em;
`

const storyCss = css`
  margin: 1.1em 0 0;
  padding-left: 0.8em;
  border-left: 0.2em solid #a3161a55;
  font-family: ${fellFont};
  font-style: italic;
  font-size: 1.15em;
  line-height: 1.45;
  color: #4a3826;
`

/* The framework shrinks the images of a help text (p img, li img): && passes it */
const iconCss = css`
  && {
    width: 1.3em;
    height: 1.3em;
    top: 0;
    object-fit: contain;
    vertical-align: middle;
  }
`

const roundCss = css`
  && {
    border-radius: 50%;
    object-fit: cover;
  }
`

/** An oval printed icon (the Guide icon of the tiles): its own proportions, the ellipse drawn by the CSS */
const ovalCss = css`
  && {
    width: auto;
    border-radius: 50%;
  }
`
