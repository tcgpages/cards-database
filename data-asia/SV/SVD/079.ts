import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "オトシドリ",
		'zh-tw': "下石鳥"
	},

	illustrator: "Sekio",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: {
		ja: "胸の 羽毛と 抜け落ちた 羽根で 作った 袋に 物を 入れて 高いところから 落として 遊ぶ。",
		'zh-tw': "會把東西裝在用胸部的絨羽和脫落的羽毛做成的袋子裡， 然後從高處往下丟來玩耍。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "おとどけポケット",
			'zh-tw': "親送口袋"
		},

		effect: {
			ja: "自分の山札からたねポケモンを1枚選び、ベンチに出す。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇1張【基礎】寶可夢卡，放置於備戰區。並且重洗牌庫。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "ダークエッジ",
			'zh-tw': "暗黑刀鋒"
		},

		effect: {
			ja: "このポケモンについているエネルギーを1個選び、トラッシュする。",
			'zh-tw': "選擇1個這隻寶可夢身上附加的能量，將其丟棄。"
		},

		damage: 120,
		cost: ["Darkness", "Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721137,
				tcgplayer: 588882,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [962]
}

export default card