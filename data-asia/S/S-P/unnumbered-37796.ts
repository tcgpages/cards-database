import { Card } from "../../../interfaces"
import Set from "../S-P"

const card: Card = {
	set: Set,
	name: { ja: "勝利の証" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから基本エネルギーを2枚まで選び、相手に見せて、手札に加える。" },

	variants: [
		{
			type: "holo",
			stamp: ["3rd-place"],
		},
	],
	rarity: "Promo",
	regulationMark: "D",
}

export default card
