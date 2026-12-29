import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../PCG6"

const card: Card = {
	set: Set,
	name: {
		ja: "ホロンエネルギーSYN:GL",
	},

	rarity: "Uncommon",
	category: "Energy",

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
	energyType: "Special",
};

export default card
