import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ポケヒーラー+" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "このカードは、同じ名前のカードと2枚同時に使ってもよい。\n1枚使ったなら、自分のバトルポケモン1匹から、ダメージカウンターを1個とり、特殊状態を1つ回復させる。\n2枚使ったなら、自分のバトルポケモン1匹から、ダメージカウンターを8個とり、特殊状態をすべて回復させる。（この効果は、2枚で1回はたらく。）",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690643,
				tcgplayer: 608201,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690643,
				tcgplayer: 608201,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
