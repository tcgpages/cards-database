import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../PCG5"

const card: Card = {
	set: Set,
	name: {
		ja: "巨大な切りかぶ",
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
	trainerType: "Stadium",
};

export default card
