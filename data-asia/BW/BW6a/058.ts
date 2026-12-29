import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ゴールドポーション" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のバトルポケモンのHPを「90」回復する。" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568756,
				tcgplayer: 601580,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 568756,
				tcgplayer: 601580,
			},
		},
	],
	rarity: "Rare",
}

export default card
