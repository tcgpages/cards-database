import { Card } from "../../../interfaces"
import Set from "../SVB"

const card: Card = {
	set: Set,

	name: {
		ja: "ダブルターボエネルギー",
		'zh-tw': "雙重渦輪能量"
	},

	category: "Energy",
	energyType: "Special",
	regulationMark: "F",
	effect: {
		ja: "このカードは、ポケモンについているかぎり、無エネルギー2個ぶんとしてはたらく。\nこのカードをつけているポケモンが使うワザの、相手のポケモンへのダメージは「-20」される。",
	},
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 692842,
				tcgplayer: 588661,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card