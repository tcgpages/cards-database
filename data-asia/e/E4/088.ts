import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../E4"

const card: Card = {
	set: Set,
	name: {
		ja: "ミラージュスタジアム",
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
	trainerType: "Stadium",
};

export default card
