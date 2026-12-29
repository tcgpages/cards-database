import { Card } from "../../../interfaces"
import Set from "../XYD"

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
			thirdParty: {
				cardmarket: 563713,
				tcgplayer: 605181,
			},
		},
	],
	rarity: "None",
}

export default card
