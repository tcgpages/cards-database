import { Card } from "../../../interfaces"
import Set from "../SEF"

const card: Card = {
	set: Set,
	name: { ja: "博士の研究（アララギ博士）" },
	illustrator: "Hideki Ishikawa",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべてトラッシュし、山札を7枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 523690,
				tcgplayer: 594299,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
