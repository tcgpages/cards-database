import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHM"

const card: Card = {
	set: localSets.ja,
	name: { ja: "ダブルターボエネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、無エネルギー2個ぶんとしてはたらく。\nこのカードをつけているポケモンが使うワザの、相手のポケモンへのダメージは「-20」される。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752369,
				tcgplayer: 588797,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
