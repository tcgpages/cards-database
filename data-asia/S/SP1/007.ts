import { Card } from "../../../interfaces"
import Set from "../SP1"

const card: Card = {
	set: Set,
	name: { ja: "ホップ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を3枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 524790,
				tcgplayer: 595442,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
