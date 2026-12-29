import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ギンガ団のマーズ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の山札からカードを2枚引く。その後、相手の手札から、オモテを見ないでカードを1枚選び、山札の一番下にもどす。\nサポーターは、自分の番に1回だけ使える。使ったら、自分のバトル場の横におき、自分の番の終わりにトラッシュ。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698899,
				tcgplayer: 605984,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			subtype: "no-rarity",
			thirdParty: { cardmarket: 698899 },
		},
		{
			type: "normal",
			subtype: "no-rarity",
			thirdParty: { cardmarket: 698899 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698899,
				tcgplayer: 605984,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
