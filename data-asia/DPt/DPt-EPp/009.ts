import { Card } from "../../../interfaces"
import Set from "../DPt-EPp"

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
			thirdParty: { cardmarket: 678480 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678480 },
		},
	],
	rarity: "None",
}

export default card
