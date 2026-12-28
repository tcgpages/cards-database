import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "クヌギダマ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "かたいからだ" },
			effect: { ja: "このポケモンがワザによって受けるダメージは、「-10」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Grass", "Colorless"],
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
				cardmarket: 784205,
				tcgplayer: 612825,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784205,
				tcgplayer: 612825,
			},
		},
	],
	rarity: "Common",
	dexId: [204],
}

export default card
