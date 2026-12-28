import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "夜の転送装置" },
	illustrator: "Ryota Saito",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、自分の手札をすべて山札にもどし、自分の山札の好きなカードを1枚、手札に加える。その後、山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677640,
				tcgplayer: 607458,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677640 },
		},
	],
	rarity: "Uncommon",
}

export default card
