import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "プラターヌ博士" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべてトラッシュし、山札を7枚引く。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564548,
				tcgplayer: 603136,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564548 },
		},
	],
	rarity: "Uncommon",
}

export default card
