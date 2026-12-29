import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../PCG6"

const card: Card = {
	set: Set,
	name: {
		ja: "ホロンの科学者",
	},

	rarity: "Uncommon",
	category: "Trainer",

	thirdParty: { tcgplayer: 611430 },
	variants: [
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { tcgplayer: 611430 },
		},
		{
			type: "normal",
			stamp: ["1st edition"],
			thirdParty: { tcgplayer: 611430 },
		},
	],
	trainerType: "Supporter",
};

export default card
