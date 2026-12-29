import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "オーキドはかせの訪問" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の山札からカードを3枚引く。その後、自分の手札を1枚選び、山札の一番下にもどす。\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676243,
				tcgplayer: 607710,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676243 },
		},
	],
	rarity: "Uncommon",
}

export default card
