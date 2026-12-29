import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "焼けた塔" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのプレイヤーは、それぞれ、自分の番ごとにコインを1回投げてよい。オモテなら、自分のトラッシュの基本エネルギーを1枚、相手に見せてから、手札に加える。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669080,
				tcgplayer: 608872,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669080 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669080 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669080 },
		},
	],
	rarity: "Uncommon",
}

export default card
