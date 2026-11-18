import { faFeatherPointed } from '@fortawesome/free-solid-svg-icons/faFeatherPointed'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons/faMagnifyingGlass'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { MaterialMove } from '@gamepark/rules-api'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { SealButton } from './SealButton'

/**
 * The seal to study an animal, on the bottom centre of the tile, or to take inspiration from a character, on the
 * silhouette of its top left corner: the whole bottom of a character is printed (icons, VP, effect), while the
 * silhouette only tells a character, as the feather of the seal does
 */
export const TileSeal: FC<{ move: MaterialMove; character: boolean }> = ({ move, character }) => {
  const { t } = useTranslation()
  return (
    <SealButton move={move} x={character ? -1.75 : 0} y={character ? -1.75 : 1.6} title={character ? t('button.inspire', 'Take inspiration') : t('button.study', 'Study')}>
      <FontAwesomeIcon icon={character ? faFeatherPointed : faMagnifyingGlass} />
    </SealButton>
  )
}
