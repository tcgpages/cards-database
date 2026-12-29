import { Card } from "../../../interfaces"
import Set from "../XYF"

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
				cardmarket: 563249,
				tcgplayer: 605366,
			},
		},
	],
	rarity: "None",
}

export default card
