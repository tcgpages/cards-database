import { Card } from "../../../interfaces"
import Set from "../SJ"

const card: Card = {
	set: Set,

	name: {
		ja: "スーパーボール",
		'zh-tw': "超級球"
	},

	illustrator: "Toyste Beach",
	category: "Trainer",

	effect: {
		ja: "自分の山札を上から7枚見る。その中からポケモンを1枚選び、相手に見せて、手札に加える。残りのカードは山札にもどして切る。",
		'zh-tw': "查看自己的牌庫上方7張卡。選擇其中1張寶可夢卡，在給對手看過後加入手牌。將剩餘卡放回牌庫並重洗。"
	},

	trainerType: "Item",
	regulationMark: "D",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 583237,
				tcgplayer: 594187,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card