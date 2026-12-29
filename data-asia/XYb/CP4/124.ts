import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "プラターヌ博士" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべてトラッシュし、山札を7枚引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562803,
				tcgplayer: 605621,
			},
		},
	],
	rarity: "None",
}

export default card
