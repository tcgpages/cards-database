import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "おとどけドローン" },
	illustrator: "inose yukie",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを2回投げ、すべてオモテなら、自分の山札から好きなカードを1枚選び、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801372,
				tcgplayer: 630283,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
