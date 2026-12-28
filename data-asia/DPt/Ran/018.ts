import { Card } from "../../../interfaces"
import Set from "../Ran"

const card: Card = {
	set: Set,
	name: { ja: "グレッグル" },
	illustrator: "Ransen! PokémonScramble",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",
	level: 23,

	attacks: [
		{
			name: { ja: "ヘドロなげ" },
			damage: 40,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675959 },
		},
	],
	rarity: "None",
	dexId: [453],
}

export default card
