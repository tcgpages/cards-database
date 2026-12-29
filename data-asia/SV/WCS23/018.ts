import { Card } from "../../../interfaces"
import Set from "../WCS23"

const card: Card = {
	set: Set,
	name: { ja: "スーパーボール" },
	illustrator: "Studio Bora Inc.",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から7枚見て、その中からポケモンを1枚選び、相手に見せて、手札に加える。残りのカードは山札にもどして切る。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 723887,
				tcgplayer: 593342,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
