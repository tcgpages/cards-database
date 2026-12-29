import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "スージーの抽選" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の手札を2枚までトラッシュ。\n1枚トラッシュしたなら、自分の山札からカードを3枚引く。2枚トラッシュしたなら、4枚引く。\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698726,
				tcgplayer: 606758,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698726,
				tcgplayer: 606758,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
