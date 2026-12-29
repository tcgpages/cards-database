import { Card } from "../../../interfaces"
import Set from "../SGG"

const card: Card = {
	set: Set,
	name: { ja: "シバ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべて山札にもどして切る。その後、山札を4枚引く。前の相手の番に、自分のポケモンがきぜつしていたなら、引く枚数は7枚になる。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564250,
				tcgplayer: 593924,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
}

export default card
