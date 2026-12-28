import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "マイのおねがい" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分のトラッシュから、それぞれちがう名前の「トレーナーのカード」を2枚選び、相手プレイヤーに見せ、その中から1枚を選んでもらう。自分は、選ばれたカードを手札に加え、残りのカードをトラッシュ。\n（自分のトラッシュに、同じ名前の「トレーナーのカード」1種類しかないなら、そのうち1枚を選び、相手プレイヤーに見せてから、手札に加える。）\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690646,
				tcgplayer: 608190,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690646,
				tcgplayer: 608190,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
