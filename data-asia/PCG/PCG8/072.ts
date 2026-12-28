import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../PCG8"

const card: Card = {
	set: Set,
	name: {
		ja: "封印の結晶",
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
