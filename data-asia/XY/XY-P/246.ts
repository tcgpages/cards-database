import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "プラターヌ博士" },
	illustrator: "Megumi Mizutani",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべてトラッシュし、山札を7枚引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 602150,
				cardmarket: 553943,
			},
		},
	],
	rarity: "Promo",
}

export default card
