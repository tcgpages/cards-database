import { Card } from "../../../interfaces"
import Set from "../BKW"

const card: Card = {
	set: Set,
	name: { ja: "アララギ博士" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべてトラッシュし、山札を7枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604962,
				cardmarket: 568007,
			},
		},
	],
	rarity: "None",
}

export default card
