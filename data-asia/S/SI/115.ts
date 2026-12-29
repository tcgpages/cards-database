import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "カプ・レヒレ",
		'zh-tw': "卡璞・鰭鰭"
	},

	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "スマッシュターン",
			'zh-tw': "粉碎迴轉"
		},

		effect: {
			ja: "のぞむなら、このポケモンをベンチポケモンと入れ替える。",
			'zh-tw': "若希望，將這隻寶可夢與備戰寶可夢互換。"
		},

		damage: 30,
		cost: ["Water"]
	}, {
		name: {
			ja: "オーシャンループ",
			'zh-tw': "大洋閉環"
		},

		effect: {
			ja: "このポケモンについているエネルギーを1個選び、手札にもどす。",
			'zh-tw': "選擇1個這隻寶可夢身上附加的能量，放回手牌。"
		},

		damage: 120,
		cost: ["Water", "Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "守り神と 呼ばれるが 無闇に 近付く 相手には 恐ろしい 災いを もたらすこともある。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587825,
				tcgplayer: 595657,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [788]
}

export default card