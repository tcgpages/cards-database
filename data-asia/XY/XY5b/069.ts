import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "サイレントラボ" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの場・手札・トラッシュにあるたねポケモンの特性は、すべてなくなる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563823,
				tcgplayer: 603784,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563823 },
		},
	],
	rarity: "Uncommon",
}

export default card
