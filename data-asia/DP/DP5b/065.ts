import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "キッサキしんでん" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの場の「進化していないポケモン」全員の最大HPは、それぞれ「20」ずつ大きくなる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698436,
				tcgplayer: 607002,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698436 },
		},
	],
	rarity: "Uncommon",
}

export default card
