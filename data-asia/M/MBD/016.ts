import { Card } from "../../../interfaces"
import Set from "../MBD"

const card: Card = {
	set: Set,
	name: { ja: "ヒーローマント" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンの最大HPは「＋100」される。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 660161 },
		},
	],
	regulationMark: "H",
	rarity: "None",
}

export default card
