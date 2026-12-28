import { Card } from "../../../interfaces"
import Set from "../MA"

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
			thirdParty: { tcgplayer: 737269 },
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
