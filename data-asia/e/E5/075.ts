import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../E5"

const card: Card = {
	set: Set,
	name: {
		ja: "スピードボール",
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
			stamp: ["1st Edition"],
		},
	],
	trainerType: "Item",
};

export default card
