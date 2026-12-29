import { Card } from "../../../interfaces"
import Set from "../Ran"

const card: Card = {
	set: Set,
	name: { ja: "コラッタ" },
	illustrator: "Ransen! PokémonScramble",
	category: "Pokemon",
	hp: 30,
	types: ["Colorless"],
	stage: "Basic",
	level: 9,

	attacks: [
		{
			name: { ja: "かみつく" },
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
			thirdParty: { cardmarket: 675956 },
		},
	],
	rarity: "None",
	dexId: [19],
}

export default card
