import { Card } from "../../../interfaces"
import Set from "../X30"

const card: Card = {
	set: Set,
	name: { ja: "スーパーボール" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から7枚見る。その中からポケモンを1枚選び、相手に見せてから、手札に加えてよい。残りのカードは山札にもどし、山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564420,
				tcgplayer: 606008,
			},
		},
	],
	rarity: "None",
}

export default card
