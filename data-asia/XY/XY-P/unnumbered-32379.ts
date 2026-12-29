import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ジムバッジ" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "ウラが出るまでコインを投げ、オモテの数ぶん、自分の山札を引く。" },

	variants: [
		{
			type: "holo",
			foil: "cosmos",
		},
	],
	rarity: "Promo",
}

export default card
