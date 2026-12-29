import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "巨大植物の森" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの草ポケモンは、最初の自分の番や出したばかりの番でも進化できる。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562806,
				tcgplayer: 605624,
			},
		},
	],
	rarity: "None",
}

export default card
