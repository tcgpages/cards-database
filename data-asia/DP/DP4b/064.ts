import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "たべのこし" },
	illustrator: "Daisuke Ito",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "自分の番の終わりに、このカードをつけているポケモンがバトル場にいるなら、そのポケモンのダメージカウンターを1個とる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698654,
				tcgplayer: 606852,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698654 },
		},
	],
	rarity: "Uncommon",
}

export default card
