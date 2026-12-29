import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ヒレの化石" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を下から7枚見る。その中から「アマルス」を1枚選び、ベンチに出してよい。残りのカードは山札にもどし、山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564141,
				tcgplayer: 603518,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564141 },
		},
	],
	rarity: "Common",
}

export default card
