import { Card } from "../../../interfaces"
import Set from "../Ran"

const card: Card = {
	set: Set,
	name: { ja: "ミュウツー" },
	illustrator: "Ransen! PokémonScramble",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],
	stage: "Basic",
	level: 65,

	attacks: [
		{
			name: { ja: "ちょうねんりき" },
			damage: 70,
			cost: ["Psychic", "Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675950 },
		},
	],
	rarity: "None",
	dexId: [150],
}

export default card
