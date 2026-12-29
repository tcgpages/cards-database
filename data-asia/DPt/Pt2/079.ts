import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "デンジの哲学" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の手札が6枚になるように、自分の山札からカードを引く。のぞむなら、カードを引く前に、自分の手札を1枚トラッシュしてよい。\n（山札からカードを引けないなら、このカードは使えない。）\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678159,
				tcgplayer: 607225,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 678159 },
		},
	],
	rarity: "Uncommon",
}

export default card
