import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "パワフル無色エネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、無エネルギー1個ぶんとしてはたらく。\nこのカードをつけている無ポケモンが使うワザの、相手のバトルポケモンへのダメージは「+20」される。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568806 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
