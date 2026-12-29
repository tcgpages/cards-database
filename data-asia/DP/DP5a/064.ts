import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "バクのトレーニング" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の山札からカードを2枚引く。自分のポケモンがワザを使うとき、このカードが自分のバトル場の横にあるなら、自分のバトルポケモンの、バトルポケモンに与えるワザのダメージは、すべて「+10」される。\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698513,
				tcgplayer: 606884,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			subtype: "no-rarity",
			thirdParty: { cardmarket: 698513 },
		},
		{
			type: "normal",
			subtype: "no-rarity",
			thirdParty: { cardmarket: 698513 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698513,
				tcgplayer: 606884,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
