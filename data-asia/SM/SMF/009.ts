import { Card } from "../../../interfaces"
import Set from "../SMF"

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
			thirdParty: {
				cardmarket: 565060,
				tcgplayer: 599073,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
