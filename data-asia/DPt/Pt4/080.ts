import { Card } from "../../../interfaces"
import Set from "../Pt4"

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
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676230,
				tcgplayer: 607705,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676230 },
		},
	],
	rarity: "Uncommon",
}

export default card
