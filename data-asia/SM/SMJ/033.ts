import { Card } from "../../../interfaces"
import Set from "../SMJ"

const card: Card = {
	set: Set,
	name: { ja: "エーテルパラダイス保護区" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの草または雷タイプのたねポケモンが、相手のポケモンから受けるワザのダメージは「-30」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564838 },
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
