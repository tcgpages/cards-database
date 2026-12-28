import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "炎のトーチ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の手札から炎エネルギーを1枚選び、トラッシュする。その後、自分の山札を2枚引く。" },

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 552859 },
		},
	],
	rarity: "Promo",
}

export default card
