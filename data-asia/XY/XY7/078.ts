import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "色の消えた町" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "ポケモンチェックのたび、おたがいのＭ進化ポケモン全員に、ダメカンをそれぞれ2個ずつのせる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563590,
				tcgplayer: 603918,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563590 },
		},
	],
	rarity: "Uncommon",
}

export default card
