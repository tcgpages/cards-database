import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../E2"

const card: Card = {
	set: Set,
	name: {
		ja: "ポケモン大好きクラブ",
	},

	rarity: "Uncommon",
	category: "Trainer",

	variants: [
		{
			type: "normal",
		},
		{
			type: "normal",
			stamp: ["1st edition"],
		},
	],
	trainerType: "Supporter",
};

export default card
