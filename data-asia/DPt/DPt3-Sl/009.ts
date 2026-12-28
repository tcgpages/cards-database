import { Card } from "../../../interfaces"
import Set from "../DPt3-Sl"

const card: Card = {
	set: Set,
	name: { ja: "エネルギー再生" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを3回投げる。\nオモテの数ぶんの基本エネルギーを、自分のトラッシュから選び、相手プレイヤーに見せてから、手札に加える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676461,
				tcgplayer: 608739,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676461,
				tcgplayer: 608739,
			},
		},
	],
	rarity: "None",
}

export default card
