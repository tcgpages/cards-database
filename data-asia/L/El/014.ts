import { Card } from "../../../interfaces"
import Set from "../El"

const card: Card = {
	set: Set,
	name: { ja: "チアガールの声援" },
	illustrator: "Kouki Saitou",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の山札からカードを3枚引く。\n相手は、のぞむなら、山札からカードを1枚引いてよい。\nサポーターは、自分の番に1枚だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669152,
				tcgplayer: 608709,
			},
		},
	],
	rarity: "None",
}

export default card
