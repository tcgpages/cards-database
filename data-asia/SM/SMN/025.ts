import { Card } from "../../../interfaces"
import Set from "../SMN"

const card: Card = {
	set: Set,
	name: { ja: "デンジ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札にあるグッズと雷エネルギーを1枚ずつ、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564770,
				tcgplayer: 596551,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
}

export default card
