import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "博士の研究" },
	illustrator: "kirisAki",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべてトラッシュし、山札を7枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 761102 },
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
