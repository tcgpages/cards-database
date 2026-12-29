import { Card } from "../../../interfaces"
import Set from "../S-P"

const card: Card = {
	set: Set,
	name: { ja: "ダンデ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "この番、自分のポケモンが使うワザの、相手のバトルポケモンへのダメージは「+30」される。" },

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 597363,
				cardmarket: 561780,
			},
		},
	],
	regulationMark: "D",
	rarity: "Promo",
}

export default card
