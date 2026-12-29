import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ねっこの化石" },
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
				cardmarket: 765763,
				tcgplayer: 609327,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765763 },
		},
	],
	rarity: "Common",
	hp: 40,
}

export default card
