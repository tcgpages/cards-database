import { Card } from "../../../interfaces"
import Set from "../L-P"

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
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608561,
				cardmarket: 566098,
			},
		},
	],
	rarity: "Promo",
	dexId: [161],
}

export default card
