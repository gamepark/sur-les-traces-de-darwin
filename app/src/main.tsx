import { SurLesTracesDeDarwinOptionsSpecV2 } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinOptions'
import { SurLesTracesDeDarwinRules } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinRules'
import { SurLesTracesDeDarwinSetup } from '@gamepark/sur-les-traces-de-darwin/SurLesTracesDeDarwinSetup'
import { GameProvider } from '@gamepark/react-game'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { gameAnimations } from './animations/GameAnimations'
import { App } from './App'
import { Locators } from './locators/Locators'
import { rulesHelp } from './material/help/rulesHelp'
import { Material } from './material/Material'
import { DarwinLogs } from './logs/DarwinLogs'
import { DarwinScoring } from './scoring/DarwinScoring'
import { theme } from './theme'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GameProvider
      game="sur-les-traces-de-darwin"
      Rules={SurLesTracesDeDarwinRules}
      optionsSpec={SurLesTracesDeDarwinOptionsSpecV2}
      GameSetup={SurLesTracesDeDarwinSetup}
      material={Material}
      locators={Locators}
      animations={gameAnimations}
      theme={theme}
      scoring={new DarwinScoring()}
      logs={new DarwinLogs()}
      rulesHelp={rulesHelp}
    >
      <App />
    </GameProvider>
  </StrictMode>
)
