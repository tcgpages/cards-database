import { Card } from "../../../interfaces"
import Set from "../SMM"

const card: Card = {
	set: Set,
	name: { ja: "ハウ" },
	illustrator: "TOKIYA",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を3枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564689,
				tcgplayer: 596357,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
