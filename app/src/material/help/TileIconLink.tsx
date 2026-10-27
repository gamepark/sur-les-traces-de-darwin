import { css } from '@emotion/react'
import { FC } from 'react'
import chart from '../../images/icons/chart.webp'
import emblematic from '../../images/icons/emblematic.webp'
import guideIcon from '../../images/icons/guide-icon.jpg'
import compass from '../../images/tokens/compass.webp'
import { TopicLink } from './HelpLink'
import { HelpTopic } from './helpTopics'

export type TileIcon = 'chart' | 'guide' | 'compass' | 'crown'

const images: Record<TileIcon, string> = { chart, guide: guideIcon, compass, crown: emblematic }

/** An icon printed on the tiles, drawn in the text rather than named, and a link to the help of the icons */
export const TileIconLink: FC<{ icon: TileIcon }> = ({ icon }) => (
  <TopicLink topic={HelpTopic.TileIcons} bare>
    <img src={images[icon]} alt="" css={[inlineIconCss, icon === 'guide' && ovalCss]} />
  </TopicLink>
)

/* The framework shrinks the images of a help text: && passes it */
const inlineIconCss = css`
  && {
    height: 1.35em;
    width: auto;
    top: 0;
    margin: 0 0.1em;
    vertical-align: -0.3em;
  }
`

const ovalCss = css`
  && {
    border-radius: 50%;
  }
`
