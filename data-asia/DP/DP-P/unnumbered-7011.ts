import { Card } from "../../../interfaces"
import Set from "../DP-P"

const card: Card = {
	set: Set,
	name: { ja: "たての化石" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "このカードは、無の「たねポケモン」として場に出すことができる（このカードがきぜつしたら、相手プレイヤーはサイドを1枚とる）。このカードは特殊状態にならず、にげるができない。このカードの持ち主は、自分の番に、場からこのカードをトラッシュしてよい（この効果はきぜつではない）。",
	},

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: { tcgplayer: 617284 },
		},
	],
	rarity: "Promo",
	hp: 50,

	abilities: [
		{
			name: { ja: "たてのせきしつ" },
			type: "Poke-BODY",
			effect: {
				ja: "このポケモンが、相手のワザによるダメージを受けるとき、このポケモンの持ち主は、ウラが出るまでコインを投げ続ける。このポケモンが受けるダメージは、その間に出たオモテ×10ダメージぶん、小さくなる。",
			},
		},
	],
}

export default card
