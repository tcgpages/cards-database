import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "N" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーは、それぞれ、手札をすべて山札にもどし、山札を切る。その後、それぞれ、自分のサイドの残り枚数ぶん、山札を引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604806,
				cardmarket: 568251,
			},
		},
	],
	rarity: "None",
}

export default card
