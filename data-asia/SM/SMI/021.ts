import { Card } from "../../../interfaces"
import Set from "../SMI"

const card: Card = {
	set: Set,
	name: { ja: "アクアパッチ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュにある水エネルギーを1枚、ベンチの水ポケモンにつける。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564861,
				tcgplayer: 596691,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
