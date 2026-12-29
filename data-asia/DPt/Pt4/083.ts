import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ひみつのコハク" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "このカードは、無の「たねポケモン」として場に出すことができる（このカードがきぜつしたら、相手プレイヤーはサイドを1枚とる）。このカードは特殊状態にならず、にげるができない。このカードの持ち主は、自分の番に、場からこのカードをトラッシュしてよい（この効果はきぜつではない）。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676237,
				tcgplayer: 607699,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676237,
				tcgplayer: 607699,
			},
		},
	],
	rarity: "Uncommon",
	hp: 50,
}

export default card
