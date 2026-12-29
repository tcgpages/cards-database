import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "路卡利歐V"
	},

	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 210,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			'zh-tw': "波導彈"
		},

		damage: 120,
		cost: ["Fighting", "Fighting", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "ルカリオV" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 210,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "はどうだん" },
			damage: 120,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564211,
				tcgplayer: 596206,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [448],
}

export const localized = { ja }
export default card