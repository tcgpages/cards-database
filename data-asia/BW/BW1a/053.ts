import { Card } from "../../../interfaces"
import Set from "../BW1a"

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
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570043,
				tcgplayer: 600822,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 570043 },
		},
	],
	rarity: "Uncommon",
}

export default card
