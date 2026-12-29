import { Card } from "../../../interfaces"
import Set from "../SGI"

const card: Card = {
	set: Set,
	name: { ja: "コルニの気合い" },
	illustrator: "kirisAki",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札が6枚になるように、山札を引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564273,
				tcgplayer: 593947,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
}

export default card
