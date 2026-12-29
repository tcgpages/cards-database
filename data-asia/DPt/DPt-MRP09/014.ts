import { Card } from "../../../interfaces"
import Set from "../DPt-MRP09"

const card: Card = {
	set: Set,
	name: { ja: "ギラティナM" },
	illustrator: "2009 Pikachu Project",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],
	stage: "Basic",
	level: 70,

	attacks: [
		{
			name: { ja: "おにび" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 613754 },
		},
	],
	rarity: "None",
	dexId: [487],
	suffix: "SP",
}

export default card
