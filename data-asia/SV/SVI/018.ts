import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウex" },
	illustrator: "takuyoa",
	category: "Pokemon",
	hp: 200,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "10まんボルト" },
			damage: 120,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 761038,
				tcgplayer: 593380,
			},
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 593380 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [25],
}

export default card
