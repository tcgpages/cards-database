import { Card } from "../../../interfaces"
import Set from "../SD"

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
				cardmarket: 482264,
				tcgplayer: 595021,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
