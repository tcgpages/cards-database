import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "倫琴貓"
	},

	illustrator: "Atsushi Furusawa",
	category: "Pokemon",
	hp: 160,
	types: ["Lightning"],

	description: {
		'zh-tw': "倫琴貓的透視能力在發現危險事物時非常有幫助。"
	},

	stage: "Stage2",

	attacks: [{
		name: {
			'zh-tw': "閃電爪"
		},

		damage: 90,
		cost: ["Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 0,
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "レントラー" },
	illustrator: "Atsushi Furusawa",
	category: "Pokemon",
	hp: 160,
	types: ["Lightning"],

	description: { ja: "レントラーの 透視能力は 危険な ものを 発見するとき とても 役に立つのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ルクシオ" },

	attacks: [
		{
			name: { ja: "サンダークロー" },
			damage: 90,
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564206,
				tcgplayer: 596201,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [405],
}

export const localized = { ja }
export default card