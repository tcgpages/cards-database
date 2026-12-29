import { Card } from "../../../interfaces"
import Set from "../DPt-MRP09"

const card: Card = {
	set: Set,
	name: { ja: "ムクホークM" },
	illustrator: "2009 Pikachu Project",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Basic",
	level: 41,

	attacks: [
		{
			name: { ja: "つばさでうつ" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 613764 },
		},
	],
	rarity: "None",
	dexId: [398],
	suffix: "SP",
}

export default card
