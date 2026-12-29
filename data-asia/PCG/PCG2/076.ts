import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../PCG2"

const card: Card = {
	set: Set,
	name: {
		ja: "ソライシはかせの発見",
	},

	rarity: "Uncommon",
	category: "Trainer",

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
	trainerType: "Supporter",
};

export default card
