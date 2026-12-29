import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンいれかえ" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のバトルポケモンをベンチポケモンと入れ替える。" },

	variants: [{ type: "normal" }],
	rarity: "Promo",
}

export default card
