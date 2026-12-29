import { Card } from "../../../interfaces"
import Set from "../SVB"

const card: Card = {
	set: Set,

	name: {
		ja: "レベルボール",
		'zh-tw': "等級球"
	},

	illustrator: "Ryo Ueda",
	category: "Trainer",

	effect: {
		ja: "自分の山札から、HPが「90」以下のポケモンを1枚選び、相手に見せて、手札に加える。そして山札を切る。",
		'zh-tw': "從自己的牌庫選擇1張HP為「90」以下的寶可夢卡，在給對手看過後加入手牌。並且重洗牌庫。"
	},

	trainerType: "Item",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 692817,
				tcgplayer: 588647,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card