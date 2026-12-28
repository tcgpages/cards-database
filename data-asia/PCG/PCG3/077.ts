import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../PCG3"

const card: Card = {
	set: Set,
	name: {
		ja: "ポケモン回収装置",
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
	trainerType: "Item",
};

export default card
