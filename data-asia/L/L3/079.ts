import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "セキエイこうげん" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの場のポケモン全員の最大HPは、それぞれ「30」ずつ大きくなる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668864,
				tcgplayer: 608455,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668864 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668864 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668864 },
		},
	],
	rarity: "Uncommon",
}

export default card
