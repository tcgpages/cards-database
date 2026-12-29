import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "プレミアボール" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札、またはトラッシュのどちらかを選ぶ。\nその中の「ポケモンLV.X」を1枚、相手プレイヤーに見せてから、手札に加える。\n山札を見たなら、山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698724,
				tcgplayer: 606784,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698724,
				tcgplayer: 606784,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
