import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../E3"

const card: Card = {
    set: Set,
    name: {
        ja: "ぼんぐりの森",
    },

    rarity: "Uncommon",
    category: "Trainer",

    variants: [
        {
            type: "normal",
            subtype: "unlimited",
        },
        {
            type: "normal",
            subtype: "unlimited",
        }, {
            type: "normal",
            stamp: ["1st edition"],
        },
    ],
	trainerType: "Stadium",
};

export default card
