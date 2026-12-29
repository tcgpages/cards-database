import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ワタシラガ",
		'zh-tw': "白蓬蓬"
	},

	illustrator: "kodama",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "まんたんのタネ",
			'zh-tw': "全滿種子"
		},

		effect: {
			ja: "自分のベンチポケモンを1匹選び、HPをすべて回復する。",
			'zh-tw': "選擇自己的1隻備戰寶可夢，將HP全部恢復。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "ふいをつく",
			'zh-tw': "偷襲"
		},

		effect: {
			ja: "コインを1回投げウラなら、このワザは失敗。",
			'zh-tw': "擲1次硬幣若為反面，則這個招式失敗。"
		},

		damage: 50,
		cost: ["Grass"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "頭の 綿毛で つくった 糸は 光沢があり とても 美しい。 ガラル地方の 名産品。" },
	evolveFrom: { ja: "ヒメンカ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587749,
				tcgplayer: 595565,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [830]
}

export default card