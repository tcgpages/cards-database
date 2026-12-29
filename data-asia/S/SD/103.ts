import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "げんきのハチマキ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが使うワザの、相手のバトルポケモンへのダメージは「＋10」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482209,
				tcgplayer: 595010,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
