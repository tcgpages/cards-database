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
			type: "normal",
			thirdParty: {
				tcgplayer: 601924,
				cardmarket: 552794,
			},
		},
	],
	rarity: "Promo",
}

export default card
