import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../PCG2"

const card: Card = {
	set: Set,
	name: {
		ja: "スクランブルエネルギー",
	},

	rarity: "Uncommon",
	category: "Energy",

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
	energyType: "Special",
};

export default card
