import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ヒオウギシティジム" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの無ポケモン全員の最大HPは、それぞれ「20」大きくなる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 568508 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 568508 },
		},
	],
	rarity: "Uncommon",
}

export default card
