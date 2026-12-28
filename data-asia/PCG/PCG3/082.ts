import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../PCG3"

const card: Card = {
	set: Set,
	name: {
		ja: "ロケット団のトリックジム",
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
	trainerType: "Stadium",
};

export default card
