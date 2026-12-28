import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "とつげきチョッキ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが、特殊エネルギーがついている相手のポケモンから受けるワザのダメージは「-40」される。" },

	variants: [
		{
			type: "holo",
			foil: "cracked-ice",
			thirdParty: {
				tcgplayer: 602124,
				cardmarket: 553813,
			},
		},
	],
	rarity: "Promo",
}

export default card
