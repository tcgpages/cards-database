import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ミツハニー" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "集めた ミツを 住処に 運ぶ。 夜には たくさんの ミツハニーが 重なって ハチの巣になり 眠る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "むしくい" },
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
				cardmarket: 563521,
				tcgplayer: 603910,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563521,
				tcgplayer: 603910,
			},
		},
	],
	rarity: "Common",
	dexId: [415],
}

export default card
