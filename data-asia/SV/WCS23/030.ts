import { Card } from "../../../interfaces"
import Set from "../WCS23"

const card: Card = {
	set: Set,
	name: { ja: "博士の研究（フトゥー博士）" },
	illustrator: "kirisAki",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべてトラッシュし、山札を7枚引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 723899,
				tcgplayer: 593354,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
