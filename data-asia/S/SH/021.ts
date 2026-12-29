import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "勒克貓"
	},

	illustrator: "Tika Matsuno",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: {
		'zh-tw': "在銳利的爪子尖端有強烈的電流流過，只要稍微擦到，就能讓對手暈厥。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			'zh-tw': "電氣之爪"
		},

		damage: 50,
		cost: ["Lightning", "Colorless"]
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
	name: { ja: "ルクシオ" },
	illustrator: "Tika Matsuno",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "鋭い ツメの 先には 強い 電気が 流れており ほんの少し かするだけで 相手を気絶させる。" },
	stage: "Stage1",
	evolveFrom: { ja: "コリンク" },

	attacks: [
		{
			name: { ja: "でんきのツメ" },
			damage: 50,
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564205,
				tcgplayer: 596199,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [404],
}

export const localized = { ja }
export default card