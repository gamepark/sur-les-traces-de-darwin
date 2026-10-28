import { css } from '@emotion/react'
import { ScoringDescription } from '@gamepark/react-game'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { ScoreHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/ScoreHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { Trans } from 'react-i18next'
import chart from '../images/icons/chart.webp'
import discovery from '../images/icons/discovery.webp'
import { theoryBackImage } from '../material/backImages'
import darwin from '../images/tokens/darwin.webp'
import publication from '../images/tokens/publication-1.webp'
import { fellFont, wax } from '../theme/logbook'
import { ScoringHeader as Header } from './ScoringHeader'

enum ScoringKey {
  Discoveries = 1,
  Chart,
  Publications,
  Theories,
  DarwinToken,
  Total
}

/**
 * The end of the game (rulebook p. 11): the 5 categories of the score pad, then the total. The Theories also break a tie.
 * Everything is computed from the table.
 */
export class DarwinScoring implements ScoringDescription<PlayerColor, SurLesTracesDeDarwinRules, ScoringKey> {
  getScoringKeys() {
    return [ScoringKey.Discoveries, ScoringKey.Chart, ScoringKey.Publications, ScoringKey.Theories, ScoringKey.DarwinToken, ScoringKey.Total]
  }

  getScoringHeader(key: ScoringKey) {
    switch (key) {
      case ScoringKey.Discoveries:
        return (
          <Header icon={discovery}>
            <Trans i18nKey="scoring.discoveries" defaults="Discoveries" />
          </Header>
        )
      case ScoringKey.Chart:
        return (
          <Header icon={chart}>
            <Trans i18nKey="scoring.chart" defaults="Chart" />
          </Header>
        )
      case ScoringKey.Publications:
        return (
          <Header icon={publication}>
            <Trans i18nKey="scoring.publications" defaults="Publications" />
          </Header>
        )
      case ScoringKey.Theories:
        return (
          <Header icon={theoryBackImage()} wide>
            <Trans i18nKey="scoring.theories" defaults="Theories (break a tie)" />
          </Header>
        )
      case ScoringKey.DarwinToken:
        return (
          <Header icon={darwin}>
            <Trans i18nKey="scoring.darwin" defaults="Darwin token" />
          </Header>
        )
      case ScoringKey.Total:
        return (
          <Header strong>
            <Trans i18nKey="scoring.total" defaults="Victory points" />
          </Header>
        )
    }
  }

  getScoringPlayerData(key: ScoringKey, player: PlayerColor, rules: SurLesTracesDeDarwinRules) {
    const score = new ScoreHelper(rules.game, player)
    switch (key) {
      case ScoringKey.Discoveries:
        return score.discoveries
      case ScoringKey.Chart:
        return score.chart
      case ScoringKey.Publications:
        return score.publicationsScore
      case ScoringKey.Theories:
        return score.theoriesScore
      case ScoringKey.DarwinToken:
        return score.darwinToken
      case ScoringKey.Total:
        return <span css={totalCss}>{score.score}</span>
    }
  }
}

const totalCss = css`
  font-family: ${fellFont};
  font-size: 1.4em;
  color: ${wax};
`
