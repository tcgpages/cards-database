import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../PCG9"

const card: Card = {
	set: Set,
	name: {
		ja: "ボロのつりざお",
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
			stamp: ["1st edition"],
		},
	],
	trainerType: "Item",
};

export default card
