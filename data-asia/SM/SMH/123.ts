import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ビッケ" },
	illustrator: "take",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーは、それぞれ自分の手札を数えたあと、すべて山札にもどして切る。その後、おたがいのプレイヤーは、それぞれもどした枚数ぶん山札を引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 565001,
				tcgplayer: 599339,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
