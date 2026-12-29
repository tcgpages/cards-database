import { Card } from "../../../interfaces"
import Set from "../CLK"

const card: Card = {
	set: Set,
	name: { ja: "ミュウツー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "サイコキネシス" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "バリアー" },
			cost: ["Psychic", "Psychic"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 744639 },
		},
	],
	rarity: "None",
	dexId: [150],
}

export default card
