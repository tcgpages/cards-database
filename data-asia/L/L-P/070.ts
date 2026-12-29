import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "セキエイこうげん" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの場のポケモン全員の最大HPは、それぞれ「30」ずつ大きくなる。" },

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608609,
				cardmarket: 566210,
			},
		},
	],
	rarity: "Promo",
}

export default card
