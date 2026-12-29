import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "シロナの導き" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の山札のカードを上から7枚見て、その中のカードを1枚、手札に加える。その後、残りのカードを山札にもどし、山札を切る。\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677643,
				tcgplayer: 607446,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677643,
				tcgplayer: 607446,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
