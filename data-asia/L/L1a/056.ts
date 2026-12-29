import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "オタチ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "シッポを たてて すこしでも とおくの ようすを しらべている けいかいしんが つよい ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さぐる" },
			cost: ["Colorless"],
			effect: { ja: "相手の手札を見る。" },
		},
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Colorless"],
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
				cardmarket: 669970,
				tcgplayer: 608058,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669970,
				tcgplayer: 608162,
			},
		},
	],
	rarity: "Common",
	dexId: [161],
}

export default card
