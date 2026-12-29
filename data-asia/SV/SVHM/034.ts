import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHM"

const card: Card = {
	set: localSets.ja,
	name: { ja: "ガチガチバンド" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけている1進化ポケモンが、相手のポケモンから受けるワザのダメージは「-30」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752352,
				tcgplayer: 588781,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
