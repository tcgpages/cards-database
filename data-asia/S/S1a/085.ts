import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "大きなおまもり" },
	illustrator: "inose yukie",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンの最大HPは「30」大きくなる。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570268 },
		},
	],
	regulationMark: "D",
	rarity: "Secret Rare",
}

export default card
