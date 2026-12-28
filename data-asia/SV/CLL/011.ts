import { Card } from "../../../interfaces"
import Set from "../CLL"

const card: Card = {
	set: Set,
	name: { ja: "マルマイン" },
	illustrator: "Keiji Kinebuchi",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "ビリリダマ" },

	attacks: [
		{
			name: { ja: "でんげき" },
			damage: 50,
			cost: ["Lightning", "Lightning", "Lightning"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744602,
				tcgplayer: 591919,
			},
		},
	],
	rarity: "None",
	dexId: [101],
}

export default card
