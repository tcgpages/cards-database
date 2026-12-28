import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "バッドチームのジムとサブ" },
	illustrator: "Masakazu Fukuda",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "コインを1回投げオモテなら、相手の手札からオモテを見ないで3枚選ぶ。その後、そのカードを見てから相手の山札にもどし、山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569301,
				tcgplayer: 601390,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
