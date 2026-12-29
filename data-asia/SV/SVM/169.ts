import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "博士の研究" },
	illustrator: "Taira Akitsu",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべてトラッシュし、山札を7枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801412,
				tcgplayer: 630323,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
