import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "げんきのハチマキ" },
	illustrator: "Studio Bora Inc.",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが使うワザの、相手のバトルポケモンへのダメージは「+10」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801383,
				tcgplayer: 630294,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
