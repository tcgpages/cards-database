import { Card } from "../../../interfaces"
import Set from "../SMF"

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
				cardmarket: 565052,
				tcgplayer: 599065,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
