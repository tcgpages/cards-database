import { Card } from "../../../interfaces"
import Set from "../CLF"

const card: Card = {
	set: Set,
	name: { ja: "サワムラー" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ローキック" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "れんけいアタック" },
			damage: "80+",
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 743175,
				tcgplayer: 591953,
			},
		},
	],
	rarity: "None",
	dexId: [106],
}

export default card
