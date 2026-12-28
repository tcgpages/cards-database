import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../PCG5"

const card: Card = {
	set: Set,
	name: {
		ja: "フィールドワーカー",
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
	trainerType: "Supporter",
};

export default card
