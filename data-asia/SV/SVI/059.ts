import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "ジャッジマン" },
	illustrator: "Hideki Ishikawa",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーは、それぞれ手札をすべて山札にもどして切る。その後、それぞれ山札を4枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 761091 },
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
