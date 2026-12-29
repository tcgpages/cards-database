import { Card } from "../../../interfaces"
import Set from "../SGI"

const card: Card = {
	set: Set,
	name: { ja: "ポケギア3.0" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から7枚見る。その中からサポートを1枚選び、相手に見せて、手札に加える。残りのカードは山札にもどして切る。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564271,
				tcgplayer: 593945,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
