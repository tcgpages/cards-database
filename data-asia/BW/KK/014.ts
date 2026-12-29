import { Card } from "../../../interfaces"
import Set from "../KK"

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
				tcgplayer: 604722,
				cardmarket: 567507,
			},
		},
	],
	rarity: "None",
}

export default card
