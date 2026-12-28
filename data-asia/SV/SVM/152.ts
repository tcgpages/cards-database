import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "コック" },
	illustrator: "Hideki Ishikawa",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のバトルポケモンのHPを「70」回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801395,
				tcgplayer: 630306,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
}

export default card
