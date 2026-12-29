import { Card } from "../../../interfaces"
import Set from "../DP3"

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
				cardmarket: 698898,
				tcgplayer: 605955,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			subtype: "no-rarity",
			thirdParty: { cardmarket: 698898 },
		},
		{
			type: "normal",
			subtype: "no-rarity",
			thirdParty: { cardmarket: 698898 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698898,
				tcgplayer: 605955,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
