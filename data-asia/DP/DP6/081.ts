import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ゴージャスボール" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分の山札の「ポケモン（ポケモンLV.Xはのぞく）」を1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。\n自分のトラッシュに、すでに別の「ゴージャスボール」があるなら、このカードは使えない。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690640,
				tcgplayer: 608172,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690640,
				tcgplayer: 608172,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
