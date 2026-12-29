import { Card } from "../../../interfaces"
import Set from "../M-P"

const card: Card = {
	set: Set,
	name: { ja: "ジャンボアイス" },
	illustrator: "AYUMI ODASHIMA",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "エネルギーが3個以上ついている自分のバトルポケモンのHPを「80」回復する。" },

	variants: [{ type: "normal" }],
	regulationMark: "I",
	rarity: "Promo",
}

export default card
