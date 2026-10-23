import { faFeatherPointed } from '@fortawesome/free-solid-svg-icons/faFeatherPointed'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons/faMagnifyingGlass'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { MaterialMove } from '@gamepark/rules-api'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { SealButton } from './SealButton'

/** The seal to study an animal or take inspiration from a character, on the bottom centre of the tile */
export const TileSeal: FC<{ move: MaterialMove; character: boolean }> = ({ move, character }) => {
  const { t } = useTranslation()
  return (
    <SealButton move={move} x={0} y={1.6} title={character ? t('button.inspire', 'Take inspiration') : t('button.study', 'Study')}>
      <FontAwesomeIcon icon={character ? faFeatherPointed : faMagnifyingGlass} />
    </SealButton>
  )
}
