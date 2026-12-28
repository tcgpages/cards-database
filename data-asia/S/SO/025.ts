import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "ジュン" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を3枚引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 681852,
				tcgplayer: 594019,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
