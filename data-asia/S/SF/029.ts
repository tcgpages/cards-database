import { Card } from "../../../interfaces"
import Set from "../SF"

const card: Card = {
	set: Set,
	name: { ja: "パワフル無色エネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、無エネルギー1個ぶんとしてはたらく。\nこのカードをつけている無ポケモンが使うワザの、相手のバトルポケモンへのダメージは「+20」される。",
	},

	variants: [{ type: "normal" }],
	regulationMark: "D",
	rarity: "None",
}

export default card
