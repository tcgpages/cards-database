import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "月光のスタジアム" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの超ポケモンと悪ポケモン全員のにげるエネルギーは、すべてなくなる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698727,
				tcgplayer: 606777,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698727,
				tcgplayer: 606777,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
