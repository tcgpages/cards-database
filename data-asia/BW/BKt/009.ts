import { Card } from "../../../interfaces"
import Set from "../BKt"

const card: Card = {
	set: Set,
	name: { ja: "スーパーボール" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から7枚見る。その中からポケモンを1枚選び、相手に見せてから、手札に加えてよい。残りのカードは山札にもどし、山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 641905,
				cardmarket: 569824,
			},
		},
	],
	rarity: "None",
}

export default card
