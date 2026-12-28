import { Card } from "../../../interfaces"
import Set from "../MA"

const card: Card = {
	set: Set,
	name: { ja: "ガチガチバンド" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけている1進化ポケモンが、相手のポケモンから受けるワザのダメージは「-30」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 737265 },
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
