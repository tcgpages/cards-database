import { Card } from "../../../interfaces"
import Set from "../MA"

const card: Card = {
	set: Set,
	name: { ja: "ヒーローマント" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンの最大HPは「＋100」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 737266 },
		},
	],
	regulationMark: "H",
	rarity: "None",
}

export default card
