import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "伊布"
	},

	illustrator: "0313",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: {
		'zh-tw': "由於不穩定的基因，蘊含著各式各樣進化可能性的特殊寶可夢。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			'zh-tw': "連續舞步"
		},

		effect: {
			'zh-tw': "擲硬幣直到出現反面，造成正面出現的次數×30點傷害。"
		},

		damage: "30×",
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "イーブイ" },
	illustrator: "0313",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "不安定な 遺伝子の おかげで さまざまな 進化の 可能性を 秘めている 特殊な ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れんぞくステップ" },
			damage: "30×",
			cost: ["Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564221,
				tcgplayer: 596216,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [133],
}

export const localized = { ja }
export default card