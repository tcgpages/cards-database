import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "ジャッジマン" },
	illustrator: "Ryuta Fuse",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーは、それぞれ手札をすべて山札にもどして切る。その後、それぞれ山札を4枚引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 681851,
				tcgplayer: 593994,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
}

export default card
