import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../PCG2"

const card: Card = {
	set: Set,
	name: {
		ja: "流星の滝",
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
