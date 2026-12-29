import { Card } from "../../../interfaces"
import Set from "../SEF"

const card: Card = {
	set: Set,
	name: { ja: "ビート" },
	illustrator: "Naoki Saito",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札から基本エネルギーを1枚選び、ベンチポケモンにつける。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 523695,
				tcgplayer: 594300,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
