import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ヤトウモリ",
		'zh-tw': "夜盜火蜥"
	},

	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "コールサイン",
			'zh-tw': "呼喚信號"
		},

		effect: {
			ja: "自分の山札からポケモンを1枚選び、相手に見せて、手札に加える。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇1張寶可夢卡，在給對手看過後加入手牌。並且重洗牌庫。"
		},

		cost: ["Fire"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "獲物の 背後に 忍び寄り 気づかれる 前に 毒ガスを 浴びせて 動けなくしてしまう。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587778,
				tcgplayer: 595599,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [757]
}

export default card