import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "いちげきウーラオスV",
		'zh-tw': "一擊武道熊師V"
	},

	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 220,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "とぎすます",
			'zh-tw': "磨礪"
		},

		effect: {
			ja: "自分の山札から闘エネルギーを2枚まで選び、このポケモンにつける。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇最多2張【鬥】能量卡，附於這隻寶可夢身上。並且重洗牌庫。"
		},

		cost: ["Fighting"]
	}, {
		name: {
			ja: "インパクトブロー",
			'zh-tw': "衝擊打擊"
		},

		effect: {
			ja: "次の自分の番、このポケモンは「インパクトブロー」が使えない。",
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用「衝擊打擊」。"
		},

		damage: 180,
		cost: ["Fighting", "Fighting", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587957,
				tcgplayer: 595815,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [892]
}

export default card