import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "かいの化石 オムナイト" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を下から7枚見る。その中から「オムナイト」を1枚選び、ベンチに出してよい。残りのカードは山札にもどし、山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563011,
				tcgplayer: 602953,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563011 },
		},
	],
	rarity: "Common",
}

export default card
