import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ポケブロアー+" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "このカードは、同じ名前のカードと2枚同時に使ってもよい。\n1枚使ったなら、コインを1回投げる。オモテなら、相手のポケモン1匹に、ダメージカウンターを1個のせる。\n2枚使ったなら、相手のベンチポケモンを1匹選び、相手のバトルポケモンと入れ替える。（この効果は、2枚で1回はたらく。）",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690644,
				tcgplayer: 608199,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690644,
				tcgplayer: 608199,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
