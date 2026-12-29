import { Card } from "../../../interfaces"
import Set from "../SMG"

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
			thirdParty: { cardmarket: 565011 },
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
