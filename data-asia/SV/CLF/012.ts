import { Card } from "../../../interfaces"
import Set from "../CLF"

const card: Card = {
	set: Set,
	name: { ja: "エビワラー" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れんけいビート" },
			damage: "20+",
			cost: ["Fighting"],
		},
		{
			name: { ja: "マッハストレート" },
			damage: 60,
			cost: ["Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 743176,
				tcgplayer: 591954,
			},
		},
	],
	rarity: "None",
	dexId: [107],
}

export default card
