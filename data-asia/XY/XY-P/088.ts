import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "いやしのはごろも" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンに、手札からエネルギーをつけるたび、そのポケモンのHPを「20」回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601993,
				cardmarket: 553159,
			},
		},
	],
	rarity: "Promo",
}

export default card
