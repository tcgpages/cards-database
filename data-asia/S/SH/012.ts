import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "焚焰蚣"
	},

	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: {
		'zh-tw': "性情極具攻擊性。危險的不只是牠燒燙的身體，大大的獠牙也銳利無比。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			'zh-tw': "吐火"
		},

		damage: 30,
		cost: ["Fire"]
	}, {
		name: {
			'zh-tw': "高溫爆破"
		},

		damage: 100,
		cost: ["Fire", "Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "マルヤクデ" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "攻撃的な 性質。 焼けた 体も 危険だが 大きな キバも 鋭いぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤクデ" },

	attacks: [
		{
			name: { ja: "ひをはく" },
			damage: 30,
			cost: ["Fire"],
		},
		{
			name: { ja: "ヒートブラスト" },
			damage: 100,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564196,
				tcgplayer: 596191,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [851],
}

export const localized = { ja }
export default card