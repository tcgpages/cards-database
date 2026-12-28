import { Card } from "../../../interfaces"
import Set from "../SMC"

const card: Card = {
	set: Set,
	name: { ja: "ハラ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべて山札にもどして切る。その後、山札を4枚引く。自分がすでにGXワザを使っていたなら、引く枚数は7枚になる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 565119,
				tcgplayer: 598626,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
