import { Card } from "../../../interfaces"
import Set from "../DP-P"

const card: Card = {
	set: Set,
	name: { ja: "ずがいの化石" },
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
			thirdParty: { tcgplayer: 617292 },
		},
	],
	rarity: "Promo",
	hp: 50,

	abilities: [
		{
			name: { ja: "ずがいのせきしつ" },
			type: "Poke-BODY",
			effect: {
				ja: "相手の番に、相手のワザによるダメージで、このポケモンの残りHPがなくなったなら、このポケモンの持ち主は、ウラが出るまでコインを投げ続ける。その間に出たオモテの数ぶんのダメージカウンターを、そのワザを使ったポケモンにのせる。",
			},
		},
	],
}

export default card
