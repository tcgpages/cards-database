import { Card } from '../../../interfaces'
import Set from '../Mega Evolution Energy'

const card: Card = {
    name: {
        en: "Lightning Energy",
        fr: "Énergie Electrik",
        es: "Energía Rayo",
        it: "Energia Lampo",
        pt: "Energia de Raios",
        de: "Elektro-Energie"
    },

    rarity: "Common",
    category: "Energy",
    set: Set,
    energyType: "Normal",

    variants: [
        {
            type: "normal",
            thirdParty: {
				cardmarket: 851011,
                tcgplayer: 656266
            }
        },
        {
            type: "reverse",
            thirdParty: {
				cardmarket: 851011,
                tcgplayer: 656266
            }
        },
        {
            type: "normal",
            stamp: ["player-rewards-program"],
            languages: ["en"],
            thirdParty: { tcgplayer: 677425 }
        },
        {
            type: "holo",
            foil: "cosmos",
            stamp: ["player-rewards-program"],
            languages: ["en"],
            thirdParty: { tcgplayer: 703867 }
        }
    ],

}

export default card
