import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ファイティングスタジアム" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの闘ポケモンが使うワザの、相手のバトル場の「ポケモンEX」へのダメージは、「+20」される。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564148,
				tcgplayer: 603462,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564148,
				tcgplayer: 603462,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
