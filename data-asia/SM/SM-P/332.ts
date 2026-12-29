import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "こだわりメット" },
	illustrator: "Eske Yoshinob",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが、相手の「ポケモンGX・EX」から受けるワザのダメージは「-30」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598409,
				cardmarket: 470994,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
}

export default card
