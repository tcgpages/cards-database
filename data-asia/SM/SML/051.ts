import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "むしとりしょうねん" },
	illustrator: "kirisAki",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を2枚引く。コインを1回投げオモテなら、さらに2枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564745,
				tcgplayer: 596516,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
