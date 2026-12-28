import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ムキムキダンベル" },
	illustrator: "Eske Yoshinob",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけている1進化ポケモンの最大HPは「40」大きくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598203,
				cardmarket: 469139,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
}

export default card
