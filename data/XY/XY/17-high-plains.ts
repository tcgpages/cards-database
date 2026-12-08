import type { Card } from '../../../interfaces'
import Vivillon from './17'

// Separate English XY pack artwork. The filename is a provider identity;
// the physical card is still 17/146. Leave the existing entry alone.
const card: Card = {
  ...Vivillon,
  name: { en: 'Vivillon (High Plains Pattern)' },
  rarity: 'Rare Holo',
  variants: [
    { type: 'holo', languages: ['en'], thirdParty: { tcgplayer: 90395 } },
    { type: 'reverse', languages: ['en'], thirdParty: { tcgplayer: 90395 } },
  ],
  thirdParty: { tcgplayer: 90395 },
}

export default card
