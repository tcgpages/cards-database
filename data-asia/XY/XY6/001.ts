import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "タマタマ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "なにかの タマゴのようだが じつは 植物の タネにちかい 生き物であることが わかった。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いやがる" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563610,
				tcgplayer: 603826,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563610,
				tcgplayer: 603826,
			},
		},
	],
	rarity: "Common",
	dexId: [102],
}

export default card
