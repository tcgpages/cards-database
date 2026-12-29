import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "オダマキはかせ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の山札から、自分の手札が6枚になるまでカードを引く。\nサポーターは、自分の番に1回だけ使うことができる。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュする。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 765766,
				tcgplayer: 609330,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765766 },
		},
	],
	rarity: "Uncommon",
}

export default card
