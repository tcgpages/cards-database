import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "マスターのカギ" },
	illustrator: "Yuri Umemura",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札からカードを1枚引く。その後、コインを1回投げオモテなら、このカードを山札にもどし、山札を切る。" },

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608607,
				cardmarket: 566208,
			},
		},
	],
	rarity: "Promo",
}

export default card
