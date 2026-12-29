import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "スーパーボール" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から7枚見る。その中からポケモンを1枚選び、相手に見せて、手札に加える。残りのカードは山札にもどして切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482149,
				tcgplayer: 594998,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
