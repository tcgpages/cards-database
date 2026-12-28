import { Card } from "../../../interfaces"
import Set from "../Ran"

const card: Card = {
	set: Set,
	name: { ja: "イーブイ" },
	illustrator: "Ransen! PokémonScramble",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675960 },
		},
	],
	rarity: "None",
	dexId: [133],
}

export default card
