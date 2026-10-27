import { DevToolEntry, Dialog } from '@gamepark/react-game'
import { FC, lazy, Suspense, useState } from 'react'
import { contentCss, dialogCss } from './viewer.css'

// Loaded on demand: the viewer reads the material descriptions, which depend on the table layout
const TileViewerContent = lazy(() => import('./TileViewerContent'))

/**
 * Development only: every tile of the game with everything the code knows about it (descriptor, names and stories in each
 * language), and the issues found (missing text or image), to check the material at a glance.
 */
export const TileViewer: FC = () => {
  const [open, setOpen] = useState(false)
  return (
    <>
      <DevToolEntry icon="🦜" label="Tuiles" desc="Toutes les tuiles et leurs infos" onClick={() => setOpen(true)} />
      <Dialog open={open} onBackdropClick={() => setOpen(false)} css={dialogCss}>
        <div css={contentCss}>
          {open && (
            <Suspense fallback={null}>
              <TileViewerContent close={() => setOpen(false)} />
            </Suspense>
          )}
        </div>
      </Dialog>
    </>
  )
}
