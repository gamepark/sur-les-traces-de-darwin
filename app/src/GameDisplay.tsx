import { css } from '@emotion/react'
import { DevToolsHub, ExtensionInfoDialog, GameTable, useRules } from '@gamepark/react-game'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { isCorrespondences } from './expansion'
import { CorrespondencesButton } from './extension/CorrespondencesButton'
import { CorrespondencesPopup } from './extension/CorrespondencesPopup'
import { getTableBounds } from './locators/TableLayout'
import { TestStates } from './dev/TestStates'
import { TileViewer } from './dev/TileViewer'
import { DeckLabel } from './panels/DeckLabel'
import { NotebookBands } from './panels/NotebookBands'
import { ViewOnMyAction } from './panels/ViewOnMyAction'
import { ZoomButtons } from './panels/ZoomButtons'

export function GameDisplay() {
  const rules = useRules<SurLesTracesDeDarwinRules>()!
  const margin = { top: 7, left: 0, right: 0, bottom: 0 }
  return (
    <>
      <GameTable {...getTableBounds(rules.players.length, isCorrespondences(rules))} margin={margin} css={process.env.NODE_ENV === 'development' && tableBorder}>
        <ZoomButtons />
        <NotebookBands />
        <DeckLabel />
        <ViewOnMyAction />
        {process.env.NODE_ENV === 'development' && (
          <DevToolsHub fabBottom="calc(5em)">
            <TestStates />
            <TileViewer />
          </DevToolsHub>
        )}
      </GameTable>
      <CorrespondencesButton />
      <ExtensionInfoDialog popups={isCorrespondences(rules) ? [<CorrespondencesPopup key="correspondences" />] : []} />
    </>
  )
}

const tableBorder = css`
  border: 1px solid white;
`
