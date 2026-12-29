import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "スーパーボール" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から7枚見る。その中にあるポケモンを1枚、相手に見せてから、手札に加えてよい。残りのカードは山札にもどして切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564735,
				tcgplayer: 596469,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
