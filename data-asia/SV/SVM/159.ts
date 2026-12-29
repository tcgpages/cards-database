import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ドラセナ" },
	illustrator: "Hideki Ishikawa",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべて山札にもどして切る。その後、コインを1回投げ、オモテなら8枚、ウラなら3枚、山札を引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801402,
				tcgplayer: 630313,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
}

export default card
