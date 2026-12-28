import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ジャッジマン" },
	illustrator: "Sanosuke Sakuma",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーは、それぞれ手札をすべて山札にもどして切る。その後、それぞれ山札を4枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598411,
				cardmarket: 471004,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
}

export default card
