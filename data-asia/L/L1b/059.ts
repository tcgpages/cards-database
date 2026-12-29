import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ヒメグマ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "たべものが へる ふゆのまえに あちこちに たべものを かくす しゅうせいを もっている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とっしん" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670052,
				tcgplayer: 608294,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670052,
				tcgplayer: 608365,
			},
		},
	],
	rarity: "Common",
	dexId: [216],
}

export default card
