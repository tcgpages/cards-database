import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "メガターボ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから基本エネルギーを1枚選び、自分のM進化ポケモンにつける。" },

	variants: [
		{
			type: "reverse",
			foil: "mirror",
		},
	],
	rarity: "Promo",
}

export default card
