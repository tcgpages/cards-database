import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../PCG4"

const card: Card = {
	set: Set,
	name: {
		ja: "いかりの結晶",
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
	trainerType: "Tool",
};

export default card
