import { Card } from '../../../interfaces'
import Set from '../Mega Evolution Energy'

const card: Card = {
    name: {
        en: "Water Energy",
        fr: "Énergie Eau",
        es: "Energía Agua",
        it: "Energia Acqua",
        pt: "Energia de Água",
        de: "Wasser-Energie"
    },

    rarity: "Common",
    category: "Energy",
    set: Set,
    energyType: "Normal",

    variants: [
        {
            type: "normal",
            thirdParty: {
				cardmarket: 851010,
                tcgplayer: 656265
            }
        },
        {
            type: "reverse",
            thirdParty: {
				cardmarket: 851010,
                tcgplayer: 656265
            }
        },
        {
            type: "normal",
            stamp: ["player-rewards-program"],
            languages: ["en"],
            thirdParty: { tcgplayer: 677424 }
        },
        {
            type: "holo",
            foil: "cosmos",
            stamp: ["player-rewards-program"],
            languages: ["en"],
            thirdParty: { tcgplayer: 703866 }
        }
    ],

}

export default card
