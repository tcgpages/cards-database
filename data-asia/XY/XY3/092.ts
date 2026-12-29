import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "トレーニングセンター" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの1進化と2進化ポケモン全員の最大HPは、それぞれ「30」大きくなる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564147,
				tcgplayer: 603535,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564147 },
		},
	],
	rarity: "Uncommon",
}

export default card
