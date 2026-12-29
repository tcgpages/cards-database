import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "クロケア" },
	illustrator: "Masakazu Fukuda",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のポケモンを1匹選び、そのポケモンと、ついているすべてのカードを、山札にもどす。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564485,
				tcgplayer: 603151,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564485,
				tcgplayer: 603151,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
