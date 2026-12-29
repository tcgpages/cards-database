import { Card } from "../../../interfaces"
import Set from "../DPs-Sg"

const card: Card = {
	set: Set,
	name: { ja: "瘴気の谷" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、「たねポケモン（草または超ポケモンは、のぞく）」を、手札からベンチに出すとき、そのポケモンにダメージカウンターを2個のせる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690559,
				tcgplayer: 609095,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 690559 },
		},
	],
	rarity: "None",
}

export default card
