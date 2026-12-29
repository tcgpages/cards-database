import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "インテレオンV",
		'zh-tw': "千面避役V"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 200,
	types: ["Water"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "なみのり",
			'zh-tw': "衝浪"
		},

		damage: 40,
		cost: ["Water", "Colorless"]
	}, {
		name: {
			ja: "アクアバレット",
			'zh-tw': "水子彈"
		},

		effect: {
			ja: "相手のベンチポケモン1匹にも、20ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的1隻備戰寶可夢也受到20點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		damage: 120,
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
			thirdParty: {
				cardmarket: 587829,
				tcgplayer: 595661,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [818]
}

export default card