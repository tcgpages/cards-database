import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "フヨウのスタジアム" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの場の、超ポケモン全員のにげるに必要なエネルギーは、それぞれ2個ぶんずつ少なくなる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 765771,
				tcgplayer: 609335,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765771 },
		},
	],
	rarity: "Uncommon",
}

export default card
