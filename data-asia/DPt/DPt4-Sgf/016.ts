import { Card } from "../../../interfaces"
import Set from "../DPt4-Sgf"

const card: Card = {
	set: Set,
	name: { ja: "ナナカマドはかせ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の手札を1枚選び、残りの手札をすべて山札にもどす。その後、山札を切ってから、山札からカードを4枚引く。\n（自分の手札がこのカード1枚だけなら、このカードは使えない。）\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675997 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 675997,
				tcgplayer: 609401,
			},
		},
	],
	rarity: "None",
}

export default card
