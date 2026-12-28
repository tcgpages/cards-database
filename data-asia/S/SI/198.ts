import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ネクロズマV",
		'zh-tw': "奈克洛茲瑪V"
	},

	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 220,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "プリズムレイ",
			'zh-tw': "稜鏡之光"
		},

		effect: {
			ja: "相手のベンチポケモン2匹にも、それぞれ20ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的2隻備戰寶可夢也各受到20點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		damage: 20,
		cost: ["Psychic"]
	}, {
		name: {
			ja: "スペシャルレーザー",
			'zh-tw': "特殊鐳射"
		},

		effect: {
			ja: "このポケモンに特殊エネルギーがついているなら、120ダメージ追加。",
			'zh-tw': "若這隻寶可夢身上附有特殊能量，則增加120點傷害。"
		},

		damage: "100+",
		cost: ["Psychic", "Psychic", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 3,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587908,
				tcgplayer: 595758,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [800]
}

export default card