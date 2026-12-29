import { Card } from "../../../interfaces"
import Set from "../PBG"

const card: Card = {
	set: Set,
	name: { ja: "プラズマ団バッジ" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンは、「プラズマ団」のポケモンになる。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567985 },
		},
	],
	rarity: "None",
}

export default card
