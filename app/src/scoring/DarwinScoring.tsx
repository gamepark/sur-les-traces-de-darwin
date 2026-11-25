import { css } from '@emotion/react'
import { ScoringDescription } from '@gamepark/react-game'
import { PlayerColor } from '@gamepark/sur-les-traces-de-darwin/PlayerColor'
import { ScoreHelper } from '@gamepark/sur-les-traces-de-darwin/rules/helpers/ScoreHelper'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { Trans } from 'react-i18next'
import chart from '../images/icons/chart.webp'
import compass from '../images/tokens/compass.webp'
import discovery from '../images/icons/discovery-empty.webp'
import { theoryBackImage } from '../material/backImages'
import darwin from '../images/tokens/darwin.webp'
import classification from '../images/icons/classification.webp'
import { isCorrespondences } from '../expansion'
import publication from '../images/tokens/publication-1.webp'
import { didoneFont, wax } from '../theme/logbook'
import { CountLine, CountResultHeader, CountTotal } from './ScoreCount'
import { ScoringHeader as Header } from './ScoringHeader'

enum ScoringKey {
  Discoveries = 1,
  Chart,
  Publications,
  Theories,
  DarwinToken,
  Classifications,
  Total
}

/**
 * The end of the game (rulebook p. 11): the 5 categories of the score pad, then the total. The Theories also break a tie.
 * Everything is computed from the table.
 */
export class DarwinScoring implements ScoringDescription<PlayerColor, SurLesTracesDeDarwinRules, ScoringKey> {
  /** With the Correspondances expansion, the Darwin token is worth nothing and the Classifications score (rules p. 7) */
  getScoringKeys(rules: SurLesTracesDeDarwinRules) {
    const last = isCorrespondences(rules) ? ScoringKey.Classifications : ScoringKey.DarwinToken
    return [ScoringKey.Discoveries, ScoringKey.Chart, ScoringKey.Publications, ScoringKey.Theories, last, ScoringKey.Total]
  }

  /** The result is kept for the end of the count, in the header of the game and in the window */
  ResultHeader = CountResultHeader

  /** The lines of the categories appear one by one (see ScoreCount) */
  getScoringHeader(key: ScoringKey, rules: SurLesTracesDeDarwinRules) {
    if (key === ScoringKey.Total) return <span data-label="total">{this.header(key)}</span>
    return <CountLine line={this.getScoringKeys(rules).indexOf(key)}>{this.header(key)}</CountLine>
  }

  /** The points of a naturalist appear with their line, and the total climbs line after line (see ScoreCount) */
  getScoringPlayerData(key: ScoringKey, player: PlayerColor, rules: SurLesTracesDeDarwinRules) {
    const seat = rules.players.indexOf(player)
    const categories = this.getScoringKeys(rules).filter((category) => category !== ScoringKey.Total)
    if (key === ScoringKey.Total) {
      return (
        <span css={totalCss} data-seat={seat} data-line="total">
          <CountTotal lines={categories.map((category) => this.points(category, player, rules))} />
        </span>
      )
    }
    return (
      <CountLine line={categories.indexOf(key)} seat={seat}>
        <span css={figureCss}>{this.points(key, player, rules)}</span>
      </CountLine>
    )
  }

  header(key: ScoringKey) {
    switch (key) {
      case ScoringKey.Discoveries:
        return (
          <Header icon={discovery}>
            <Trans i18nKey="scoring.discoveries" defaults="Discoveries" />
          </Header>
        )
      case ScoringKey.Chart:
        return (
          <Header icon={chart} times={{ icon: compass, label: <Trans i18nKey="scoring.compasses" defaults="Compasses" /> }}>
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
      case ScoringKey.Classifications:
        return (
          <Header icon={classification}>
            <Trans i18nKey="scoring.classifications" defaults="Classifications" />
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

  points(key: ScoringKey, player: PlayerColor, rules: SurLesTracesDeDarwinRules): number {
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
      case ScoringKey.Classifications:
        return score.classificationsScore
      case ScoringKey.Total:
        return score.score
    }
  }
}

/** The points in a period serif with figures on the line: the logbook serif hangs its figures and reads 11 as II */
const figureCss = css`
  font-family: ${didoneFont};
  font-weight: 600;
  font-size: 1.1em;
  font-variant-numeric: lining-nums tabular-nums;
`

const totalCss = css`
  font-family: ${didoneFont};
  font-weight: 700;
  font-size: 1.45em;
  font-variant-numeric: lining-nums tabular-nums;
  color: ${wax};
`
