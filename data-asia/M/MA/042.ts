import { Card } from "../../../interfaces"
import Set from "../MA"

const card: Card = {
	set: Set,
	name: { ja: "イグニッションエネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "ポケモンについているこのカードは、自分の番の終わりにトラッシュする。\nこのカードは、ポケモンについているかぎり、無エネルギー1個ぶんとしてはたらく。\n進化ポケモンについているなら、無エネルギー3個ぶんとしてはたらく。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 737281 },
		},
	],
	regulationMark: "I",
	rarity: "None",
}

export default card
