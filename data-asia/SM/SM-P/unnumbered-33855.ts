import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "勝利の勲章" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札にある基本エネルギーを1枚、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-place"],
		},
	],
	rarity: "Promo",
	regulationMark: "A",
}

export default card
