import { Card } from "../../../interfaces"
import Set from "../SVN"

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
				cardmarket: 807577,
				tcgplayer: 676139,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
