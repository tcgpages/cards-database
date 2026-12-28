import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "カイオーガex" },
	illustrator: "Hiromichi Sugiyama",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "だいこうずい" },
			damage: 60,
			cost: ["Water", "Water", "Water", "Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613613,
				cardmarket: 570998,
			},
		},
	],
	rarity: "Promo",
	dexId: [382],
}

export default card
