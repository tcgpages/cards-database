import { Card } from "../../../interfaces"
import Set from "../SMD"

const card: Card = {
	set: Set,
	name: { ja: "ロケット団のいやがらせ" },
	illustrator: "Nakano Satoshi",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーは、それぞれ手札をすべて山札にもどして切る。その後、それぞれ山札を5枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 561369,
				tcgplayer: 598656,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
