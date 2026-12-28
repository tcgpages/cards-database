import { Card } from "../../../interfaces"
import Set from "../SGI"

const card: Card = {
	set: Set,
	name: { ja: "博士の研究（アララギ博士）" },
	illustrator: "Hideki Ishikawa",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべてトラッシュし、山札を7枚引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564274,
				tcgplayer: 593948,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
