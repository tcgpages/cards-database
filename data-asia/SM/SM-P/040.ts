import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "こだわりハチマキ" },
	illustrator: "Eske Yoshinob",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが使うワザの、相手のバトル場の「ポケモンGX・EX」へのダメージは「+30」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598117,
				cardmarket: 468569,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
}

export default card
