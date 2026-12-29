import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ボスの指令（ゲーチス）",
		'zh-tw': "老大的指令（魁奇思）"
	},

	illustrator: "NC Empire",
	category: "Trainer",

	effect: {
		ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。",
		'zh-tw': "選擇1隻對手的備戰寶可夢，與戰鬥寶可夢互換。"
	},

	trainerType: "Supporter",
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721196,
				tcgplayer: 588817,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card