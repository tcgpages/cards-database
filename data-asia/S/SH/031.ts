import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "班基拉斯V"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 230,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			'zh-tw': "頭突"
		},

		damage: 80,
		cost: ["Darkness", "Colorless", "Colorless"]
	}, {
		name: {
			'zh-tw': "大地粉碎"
		},

		damage: 150,
		cost: ["Darkness", "Darkness", "Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 4,
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "バンギラスV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 230,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "ぶちかます" },
			damage: 80,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
		{
			name: { ja: "ランドクラッシュ" },
			damage: 150,
			cost: ["Darkness", "Darkness", "Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564215,
				tcgplayer: 596210,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [248],
}

export const localized = { ja }
export default card