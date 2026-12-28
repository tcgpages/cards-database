import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "マスターの書" },
	illustrator: "Takashi Yamaguchi",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "このカードを使ったら、自分の番は終わる。\n自分の山札からカードを5枚引く。\n相手は、のぞむなら、山札からカードを5枚まで引いてよい。" },

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608594,
				cardmarket: 566195,
			},
		},
	],
	rarity: "Promo",
}

export default card
