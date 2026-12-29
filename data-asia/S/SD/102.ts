import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "大きなおまもり" },
	illustrator: "inose yukie",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンの最大HPは「30」大きくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482204,
				tcgplayer: 595009,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
