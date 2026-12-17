import { Card } from "../../../interfaces"
import Set from "../SV9"

const card: Card = {
	set: Set,

	name: {
		ja: "スパイクエネルギー"
	},

	variants: [
		{
			type: "holo",
			languages: ["ja"],
			thirdParty: {
				cardmarket: 807719,
				tcgplayer: 615008,
				cardtrader: 318642,
			},
		},
	],

	rarity: "Secret Rare",
	category: "Energy",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、{C}エネルギー1個ぶんとしてはたらく。このカードをつけているポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンにダメカンを2個のせる。"
	},

	energyType: "Special",
	regulationMark: "I"
}

export default card