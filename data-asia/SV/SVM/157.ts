import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "たんぱんこぞう" },
	illustrator: "Hitoshi Ariga",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべて山札にもどして切る。その後、山札を5枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801400,
				tcgplayer: 630311,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
