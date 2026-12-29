import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "テンガン山" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、自分の番に1回、自分のトラッシュにある鋼エネルギーを2枚、相手に見せてから、手札に加えてよい。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 565008,
				tcgplayer: 599347,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
}

export default card
