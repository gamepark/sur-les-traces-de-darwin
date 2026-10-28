import i18next from 'i18next'

/** The French edition has its own print: the pieces that carry text are shown from it when the game is played in French */
export const isFrenchEdition = () => i18next.language?.startsWith('fr') ?? false

export const byEdition = <T>(english: T, french: T): T => (isFrenchEdition() ? french : english)
