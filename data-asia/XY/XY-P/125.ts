import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ちからのハチマキ" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが使うワザの、相手のバトルポケモンへのダメージは「+20」される。" },

	variants: [
		{
			type: "holo",
			foil: "cracked-ice",
			thirdParty: {
				tcgplayer: 602030,
				cardmarket: 553344,
			},
		},
	],
	rarity: "Promo",
}

export default card
