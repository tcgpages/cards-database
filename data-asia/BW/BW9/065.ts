import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ねっこの化石 リリーラ" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を下から7枚見る。その中から「リリーラ」を1枚選び、ベンチに出してよい。残りのカードは山札にもどし、山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567577,
				tcgplayer: 602766,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567577,
				tcgplayer: 602766,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
