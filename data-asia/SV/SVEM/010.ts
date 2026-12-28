import { Card } from "../../../interfaces"
import Set from "../SVEM"

const card: Card = {
	set: Set,

	name: {
		ja: "霧の水晶",
		'zh-tw': "霧之水晶"
	},

	illustrator: "sadaji",
	category: "Trainer",

	effect: {
		ja: "自分の山札から超タイプのたねポケモンまたは超エネルギーを1枚選び、相手に見せて、手札に加える。そして山札を切る。",
		'zh-tw': "從自己的牌庫選擇1張【超】屬性的【基礎】寶可夢卡或者【超】能量卡，在給對手看過後加入手牌。並且重洗牌庫。"
	},

	trainerType: "Item",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 734229,
				tcgplayer: 589007,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card