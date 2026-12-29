import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "オダマキ博士の観察" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべて山札にもどし、山札を切る。コインを1回投げ、オモテなら7枚、ウラなら4枚、自分の山札を引く。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563821,
				tcgplayer: 603777,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563821 },
		},
	],
	rarity: "Uncommon",
}

export default card
