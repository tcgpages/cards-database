import { Card } from "../../../interfaces"
import Set from "../MEZ"

const card: Card = {
	set: Set,
	name: { ja: "ジャッジマン" },
	illustrator: "kantaro",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーは、それぞれ手札をすべて山札にもどして切る。その後、それぞれ山札を4枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709284 },
		},
	],
	regulationMark: "J",
	rarity: "None",
}

export default card
