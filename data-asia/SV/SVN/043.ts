import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "ミストエネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、無エネルギー1個ぶんとしてはたらく。\nこのカードをつけているポケモンは、相手のポケモンが使うワザの効果を受けない。（すでに受けている効果は、なくならない。）",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 807585,
				tcgplayer: 676148,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
}

export default card
