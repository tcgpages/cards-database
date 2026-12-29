import { Card } from "../../../interfaces"
import Set from "../SP3"

const card: Card = {
	set: Set,
	name: { ja: "ホラー超エネルギー" },
	category: "Energy",
	energyType: "Special",

	effect: {
		ja: "このカードは、ポケモンについているかぎり、超エネルギー1個ぶんとしてはたらく。\nこのカードをつけている超ポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンにダメカンを2個のせる。",
	},

	variants: [{ type: "holo" }],
	regulationMark: "D",
	rarity: "None",
}

export default card
