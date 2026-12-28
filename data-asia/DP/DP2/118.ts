import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "湖の結界" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいのポケモンの弱点は、すべて「×2」としてダメージ計算をおこなう。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 699112 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699112,
				tcgplayer: 605854,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
