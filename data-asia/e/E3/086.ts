import {Card} from "../../../interfaces"
import Set from "../E3"

const card: Card = {
    set: Set,
    name: {
        ja: "ブーストエネルギー",
    },

    rarity: "Uncommon",
    category: "Energy",

    variants: [
        {
            type: "normal",
            subtype: "unlimited",
        },
    ],
	energyType: "Special",
};

export default card
