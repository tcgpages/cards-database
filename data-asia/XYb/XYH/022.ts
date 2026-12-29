import { Card } from "../../../interfaces"
import Set from "../XYH"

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
			thirdParty: {
				cardmarket: 562914,
				tcgplayer: 605416,
			},
		},
	],
	rarity: "None",
}

export default card
