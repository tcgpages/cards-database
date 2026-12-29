import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "老大的指令（坂木）"
	},

	illustrator: "nagimiso",
	category: "Trainer",

	effect: {
		'zh-tw': "選擇1隻對手的備戰寶可夢，與戰鬥寶可夢互換。"
	},

	trainerType: "Supporter",
	regulationMark: "D"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "ボスの指令(サカキ)" },
	illustrator: "nagimiso",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564235,
				tcgplayer: 596178,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export const localized = { ja }
export default card