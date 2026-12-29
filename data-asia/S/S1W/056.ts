import { Card } from "../../../interfaces"
import Set from "../S1W"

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
			thirdParty: { tcgplayer: 568569 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
