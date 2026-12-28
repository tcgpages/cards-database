import { Card } from '../../../interfaces'
import Set from '../Mega Evolution Energy'

const card: Card = {
    name: {
        en: "Darkness Energy",
        fr: "Énergie Obscurité",
        es: "Energía Oscura",
        it: "Energia Oscurità",
        pt: "Energia de Escuridão",
        de: "Finsternis-Energie"
    },

    rarity: "Common",
    category: "Energy",
    set: Set,
    energyType: "Normal",

    variants: [
        {
            type: "normal",
            thirdParty: {
				cardmarket: 851014,
                tcgplayer: 656269
            }
        },
        {
            type: "reverse",
            thirdParty: {
				cardmarket: 851014,
                tcgplayer: 656269
            }
        },
        {
            type: "normal",
            stamp: ["player-rewards-program"],
            languages: ["en"],
            thirdParty: { tcgplayer: 677428 }
        },
        {
            type: "holo",
            foil: "cosmos",
            stamp: ["player-rewards-program"],
            languages: ["en"],
            thirdParty: { tcgplayer: 703870 }
        }
    ],

}

export default card
