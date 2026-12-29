import { Card } from "../../../interfaces"
import Set from "../SJ"

const card: Card = {
	set: Set,

	name: {
		ja: "ボスの指令（サカキ）",
		'zh-tw': "老大的指令（坂木）"
	},

	illustrator: "nagimiso",
	category: "Trainer",

	effect: {
		ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。",
		'zh-tw': "選擇1隻對手的備戰寶可夢，與戰鬥寶可夢互換。"
	},

	trainerType: "Supporter",
	regulationMark: "D",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 583248,
				tcgplayer: 594199,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card