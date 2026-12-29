import { Card } from "../../../interfaces"
import Set from "../SVJL"

const card: Card = {
	set: Set,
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
				cardmarket: 770892,
				tcgplayer: 588642,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
