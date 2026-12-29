import { Card } from "../../../interfaces"
import Set from "../SF"

const card: Card = {
	set: Set,
	name: { ja: "メタルソーサー" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから鋼エネルギーを1枚選び、ベンチの鋼ポケモンにつける。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 534002 },
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
