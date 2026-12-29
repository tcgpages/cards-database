import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../E5"

const card: Card = {
	set: Set,
	name: {
		ja: "サイクロンエネルギー",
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
			stamp: ["1st Edition"],
		},
	],
	energyType: "Special",
};

export default card
