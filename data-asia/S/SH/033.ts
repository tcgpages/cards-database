import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "巨牙鯊"
	},

	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: {
		'zh-tw': "會將吞下的海水從臀部的孔中噴出，藉此來游動。對血的氣味非常敏感。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			'zh-tw': "銳利之牙"
		},

		damage: 70,
		cost: ["Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "サメハダー" },
	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "おしりの 穴から 飲み込んだ 海水を 噴き出し 泳ぐ。 血の 匂いには とても 敏感。" },
	stage: "Stage1",
	evolveFrom: { ja: "キバニア" },

	attacks: [
		{
			name: { ja: "するどいキバ" },
			damage: 70,
			cost: ["Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564217,
				tcgplayer: 596212,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [319],
}

export const localized = { ja }
export default card