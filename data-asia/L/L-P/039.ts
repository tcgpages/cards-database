import { Card } from "../../../interfaces"
import Set from "../L-P"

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
			thirdParty: {
				tcgplayer: 608578,
				cardmarket: 566153,
			},
		},
	],
	rarity: "Promo",
	dexId: [216],
}

export default card
