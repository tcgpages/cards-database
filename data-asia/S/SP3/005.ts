import { Card } from "../../../interfaces"
import Set from "../SP3"

const card: Card = {
	set: Set,
	name: { ja: "ウォッシュ水エネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、水エネルギー1個ぶんとしてはたらく。\nこのカードをつけている水ポケモンは、相手のポケモンが使うワザの効果を受けない。（すでに受けている効果は、なくならない。）",
	},

	variants: [{ type: "holo" }],
	regulationMark: "D",
	rarity: "None",
}

export default card
