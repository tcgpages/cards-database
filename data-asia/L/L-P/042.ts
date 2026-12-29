import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "勝利のメダル" },
	illustrator: "Takashi Yamaguchi",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを2回投げる。\nオモテが1回なら、自分の山札からカードを1枚引く。\nすべてオモテなら、自分の山札の好きなカードを1枚、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608581,
				cardmarket: 566156,
			},
		},
	],
	rarity: "Promo",
}

export default card
