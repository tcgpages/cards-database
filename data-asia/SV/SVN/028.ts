import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "勇気のおまもり" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているたねポケモンの最大HPは「＋50」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 807570,
				tcgplayer: 632813,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
