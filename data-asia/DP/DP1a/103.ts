import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "エネルギー再生" },
	illustrator: "Hideyuki Nakajima",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを3回投げる。\nオモテの数ぶんの基本エネルギーを、自分のトラッシュから選び、相手プレイヤーに見せてから、手札に加える。" },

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
