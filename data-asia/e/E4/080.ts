import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../E4"

const card: Card = {
	set: Set,
	name: {
		ja: "地底探険隊",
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
