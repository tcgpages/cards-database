import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "豐蜜龍V"
	},

	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 210,
	types: ["Grass"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			'zh-tw': "頭錘"
		},

		damage: 30,
		cost: ["Grass"]
	}, {
		name: {
			'zh-tw': "甜蜜衝擊"
		},

		effect: {
			'zh-tw': "將這隻寶可夢恢復「30」HP。"
		},

		damage: 100,
		cost: ["Grass", "Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "タルップルV" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 210,
	types: ["Grass"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 30,
			cost: ["Grass"],
		},
		{
			name: { ja: "スイートインパクト" },
			damage: 100,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564189 },
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 596184 },
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [842],
}

export const localized = { ja }
export default card