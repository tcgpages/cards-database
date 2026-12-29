import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "喰いつくされた原野" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの悪または竜ポケモンが使うワザの、相手のバトルポケモンへのダメージは「+10」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 565006,
				tcgplayer: 599345,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
