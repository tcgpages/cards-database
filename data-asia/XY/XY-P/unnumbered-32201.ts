import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "げんきのかたまり" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュからポケモンを1枚選び、相手に見せてから、山札の上にもどす。" },

	variants: [{ type: "normal" }],
	rarity: "Promo",
}

export default card
