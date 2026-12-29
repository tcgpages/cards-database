import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ひみつのコハク プテラ" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を下から7枚見る。その中から「プテラ」を1枚選び、ベンチに出してよい。残りのカードは山札にもどし、山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569299,
				tcgplayer: 601404,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
