import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "エネルギーリンク" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンのエネルギーを1個選び、「エネルギーリンク」がついている自分の別のポケモンにつけ替える。\nこの効果は、自分の番に何回でも使える。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690645,
				tcgplayer: 608150,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690645,
				tcgplayer: 608150,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
