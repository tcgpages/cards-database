import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "ヤドン",
		'zh-tw': "呆呆獸"
	},

	illustrator: "N-DESIGN Inc.",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: {
		ja: "まぬけで 鈍感。 しっぽを 食べられても 痛みを 感じないし 生えかわったことにも 気づかない。",
		'zh-tw': "呆頭呆腦而且遲鈍。尾巴被吃掉也不會感到疼痛，甚至不會發現它又長出來了。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "じっとする",
			'zh-tw': "紋絲不動"
		},

		effect: {
			ja: "このポケモンのHPを「30」回復する。",
			'zh-tw': "將這隻寶可夢恢復「30」HP。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "つりびより",
			'zh-tw': "釣魚日"
		},

		effect: {
			ja: "自分のトラッシュからグッズを1枚選び、相手に見せて、手札に加える。",
			'zh-tw': "從自己的棄牌區選擇1張物品卡，在給對手看過後加入手牌。"
		},

		cost: ["Water"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576732 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [79]
}

export default card