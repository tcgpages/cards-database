import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../PCG9"

const card: Card = {
	set: Set,
	name: {
		ja: "孤島の隠者",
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
