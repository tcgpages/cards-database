import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ツールスクラッパー" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "おたがいの場のポケモンについている「ポケモンのどうぐ」を2枚まで選び、トラッシュする。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569122,
				tcgplayer: 601544,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569122,
				tcgplayer: 601544,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
