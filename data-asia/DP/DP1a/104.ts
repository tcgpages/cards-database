import { Card } from "../../../interfaces"
import Set from "../DP1a"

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
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
}

export default card
