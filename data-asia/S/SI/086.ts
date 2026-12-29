import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ラプラス",
		'zh-tw': "拉普拉斯"
	},

	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: {
		ja: "寒さに 強く 氷の 海も 平気。 皮膚は スベスベで 少しだけ ひんやり しているよ。",
		'zh-tw': "十分耐寒，不畏冰海。 皮膚滑滑的， 摸起來會有點涼。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "こごえるかぜ",
			'zh-tw': "冰凍之風"
		},

		effect: {
			ja: "相手のバトルポケモンをねむりにする。",
			'zh-tw': "將對手的戰鬥寶可夢【睡眠】。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "スプラッシュアーチ",
			'zh-tw': "飛濺弓擊"
		},

		effect: {
			ja: "このポケモンについているエネルギーをすべて手札にもどし、相手のベンチポケモン1匹に、100ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "將這隻寶可夢身上附加的能量全部放回手牌，對手的1隻備戰寶可夢受到100點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		cost: ["Water", "Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 587796 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [131]
}

export default card