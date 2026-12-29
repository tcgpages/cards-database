import { Card } from "../../../interfaces"
import Set from "../DPt3-Sg"

const card: Card = {
	set: Set,
	name: { ja: "ガブリアスC" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Basic",
	level: 62,

	attacks: [
		{
			name: { ja: "つめできりさく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "じしん" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 676474 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676474,
				tcgplayer: 608752,
			},
		},
	],
	rarity: "None",
	dexId: [445],
	suffix: "SP",
}

export default card
