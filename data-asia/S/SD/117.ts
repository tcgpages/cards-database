import { Card } from "../../../interfaces"
import Set from "../SD"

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
				cardmarket: 482279,
				tcgplayer: 595024,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
