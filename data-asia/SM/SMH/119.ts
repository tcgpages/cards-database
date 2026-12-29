import { Card } from "../../../interfaces"
import Set from "../SMH"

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
				cardmarket: 564997,
				tcgplayer: 599335,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
}

export default card
