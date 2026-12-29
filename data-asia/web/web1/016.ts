import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../web1"

const card: Card = {
	set: Set,
	name: {
		ja: "新ポケモン図鑑HANDY808",
	},

	rarity: "Common",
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
	trainerType: "Item",
};

export default card
