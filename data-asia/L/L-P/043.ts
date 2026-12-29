import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "勝利のメダル" },
	illustrator: "Hideaki Hakozaki",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを2回投げる。\nオモテが1回なら、自分の山札からカードを1枚引く。\nすべてオモテなら、自分の山札の好きなカードを1枚、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608582,
				cardmarket: 566157,
			},
		},
	],
	rarity: "Promo",
}

export default card
