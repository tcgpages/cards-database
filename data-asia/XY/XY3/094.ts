import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "マウンテンリング" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのベンチポケモン全員は、ワザのダメージを受けない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564149,
				tcgplayer: 603507,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564149 },
		},
	],
	rarity: "Uncommon",
}

export default card
