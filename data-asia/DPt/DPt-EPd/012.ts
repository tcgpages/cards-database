import { Card } from "../../../interfaces"
import Set from "../DPt-EPd"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンレスキュー" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュのポケモンを1枚、相手プレイヤーに見せてから、手札に加える。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 678496 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678496 },
		},
	],
	rarity: "None",
}

export default card
