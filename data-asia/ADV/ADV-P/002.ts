import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "グラードンex" },
	illustrator: "Kazuo Yazawa",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "だいじしん" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613606,
				cardmarket: 570989,
			},
		},
	],
	rarity: "Promo",
	dexId: [383],
}

export default card
