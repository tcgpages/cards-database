import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "巨大植物の森" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの草ポケモンは、最初の自分の番や出したばかりの番でも進化できる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563591,
				tcgplayer: 603921,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563591,
				tcgplayer: 603921,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
