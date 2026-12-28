import { Card } from '../../../interfaces'
import Set from '../Mega Evolution Energy'

const card: Card = {
    name: {
        en: "Metal Energy",
        fr: "Énergie Métal",
        es: "Energía Metálica",
        it: "Energia Metallo",
        pt: "Energia de Metal",
        de: "Metall-Energie"
    },

    rarity: "Common",
    category: "Energy",
    set: Set,
    energyType: "Normal",

    variants: [
        {
            type: "normal",
            thirdParty: {
				cardmarket: 851015,
                tcgplayer: 656270
            }
        },
        {
            type: "reverse",
            thirdParty: {
				cardmarket: 851015,
                tcgplayer: 656270
            }
        },
        {
            type: "normal",
            stamp: ["player-rewards-program"],
            languages: ["en"],
            thirdParty: { tcgplayer: 677429 }
        },
        {
            type: "holo",
            foil: "cosmos",
            stamp: ["player-rewards-program"],
            languages: ["en"],
            thirdParty: { tcgplayer: 703871 }
        }
    ],

}

export default card
