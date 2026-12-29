import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../PCG1"

const card: Card = {
    set: Set,
    name: {
        ja: "ポケモン図鑑HANDY909",
    },

    rarity: "Uncommon",
    category: "Trainer",

    variants: [
        {
            type: "normal",
            stamp: ["1st edition"],
        },
        {
            type: "normal",
            subtype: "unlimited",
        },
    ],
	trainerType: "Item",
};

export default card
