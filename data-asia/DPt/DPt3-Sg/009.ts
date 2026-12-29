import { Card } from "../../../interfaces"
import Set from "../DPt3-Sg"

const card: Card = {
	set: Set,
	name: { ja: "エネルギーつけかえ" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のポケモンの基本エネルギーを1個、自分の別のポケモンにつけ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 676477 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676477,
				tcgplayer: 608755,
			},
		},
	],
	rarity: "None",
}

export default card
