import { Card } from "../../../interfaces"
import Set from "../S-P"

const card: Card = {
	set: Set,
	name: { ja: "エネくじ" },
	illustrator: "ORBITALLINK Inc.",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から7枚見る。その中からエネルギーを1枚選び、相手に見せて、手札に加える。残りのカードは山札にもどして切る。" },

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 597482,
				cardmarket: 738955,
			},
		},
	],
	regulationMark: "F",
	rarity: "Promo",
}

export default card
