import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHM"

const card: Card = {
	set: localSets.ja,
	name: { ja: "勇気のおまもり" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているたねポケモンの最大HPは「＋50」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752355,
				tcgplayer: 588784,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
