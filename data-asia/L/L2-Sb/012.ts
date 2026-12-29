import { Card } from "../../../interfaces"
import Set from "../L2-Sb"

const card: Card = {
	set: Set,
	name: { ja: "エネルギー交換装置" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の手札のエネルギーを1枚、相手に見せてから、山札にもどす。もどした場合、自分の山札のエネルギーを1枚、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669095 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669095,
				tcgplayer: 611140,
			},
		},
	],
	rarity: "None",
}

export default card
