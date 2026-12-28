import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "イベルタル",
		'zh-tw': "伊裴爾塔爾"
	},

	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 130,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ダークカッター",
			'zh-tw': "暗黑利刃"
		},

		damage: 50,
		cost: ["Darkness", "Darkness"]
	}, {
		name: {
			ja: "いちげきのつばさ",
			'zh-tw': "一擊之翼"
		},

		damage: 110,
		cost: ["Darkness", "Darkness", "Darkness"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "寿命が つきるとき あらゆる 生き物の 命を 吸いつくし 繭の 姿に 戻るという。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587995,
				tcgplayer: 595864,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595865 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [717]
}

export default card