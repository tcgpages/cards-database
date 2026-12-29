import { Card } from "../../../interfaces"
import Set from "../WCS23"

const card: Card = {
	set: Set,
	name: { ja: "たんぱんこぞう" },
	illustrator: "Hitoshi Ariga",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべて山札にもどして切る。その後、山札を5枚引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 723895,
				tcgplayer: 593350,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
