import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ブロスター",
		'zh-tw': "鋼炮臂蝦"
	},

	illustrator: "tetsuya koizumi",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ねらいうち",
			'zh-tw': "狙擊"
		},

		effect: {
			ja: "相手のベンチポケモン1匹に、50ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的1隻備戰寶可夢受到50點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		cost: ["Water"]
	}, {
		name: {
			ja: "クラブハンマー",
			'zh-tw': "蟹鉗錘"
		},

		damage: 110,
		cost: ["Water", "Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "右腕の 身は よく締まっている。 もげた ハサミは 食材 として 海外に 輸出 される。" },
	evolveFrom: { ja: "ウデッポウ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587819,
				tcgplayer: 595649,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595650 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [693]
}

export default card