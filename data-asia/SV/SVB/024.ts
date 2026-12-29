import { Card } from "../../../interfaces"
import Set from "../SVB"

const card: Card = {
	set: Set,

	name: {
		ja: "ボスの指令（アカギ）",
		'zh-tw': "老大的指令（赤日）"
	},

	illustrator: "GIDORA",
	category: "Trainer",

	effect: {
		ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。",
		'zh-tw': "選擇1隻對手的備戰寶可夢，與戰鬥寶可夢互換。"
	},

	trainerType: "Supporter",
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 692836,
				tcgplayer: 588650,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card