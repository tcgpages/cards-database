import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "はねの化石" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を下から7枚見る。その中から「アーケン」を1枚選び、ベンチに出してよい。残りのカードは山札にもどし、山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567578,
				tcgplayer: 602757,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567578,
				tcgplayer: 602757,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
