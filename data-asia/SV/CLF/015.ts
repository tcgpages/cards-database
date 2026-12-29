import { Card } from "../../../interfaces"
import Set from "../CLF"

const card: Card = {
	set: Set,
	name: { ja: "ラッキー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "まるまる" },
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "すてみタックル" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 743179,
				tcgplayer: 591957,
			},
		},
	],
	rarity: "None",
	dexId: [113],
}

export default card
