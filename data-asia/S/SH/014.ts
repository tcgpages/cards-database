import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "甲賀忍蛙V"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Water"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			'zh-tw': "水漂"
		},

		damage: 40,
		cost: ["Water", "Colorless"]
	}, {
		name: {
			'zh-tw': "手裏劍亂舞"
		},

		effect: {
			'zh-tw': "擲3次硬幣，造成正面出現的次數×80點傷害。"
		},

		damage: "80×",
		cost: ["Water", "Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "ゲッコウガV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Water"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "みずきり" },
			damage: 40,
			cost: ["Water", "Colorless"],
		},
		{
			name: { ja: "しゅりけんらんぶ" },
			damage: "80×",
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×80ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564198 },
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 596193 },
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [658],
}

export const localized = { ja }
export default card