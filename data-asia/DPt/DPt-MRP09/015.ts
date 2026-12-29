import { Card } from "../../../interfaces"
import Set from "../DPt-MRP09"

const card: Card = {
	set: Set,
	name: { ja: "ドータクンM" },
	illustrator: "2009 Pikachu Project",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],
	stage: "Basic",
	level: 43,

	attacks: [
		{
			name: { ja: "さいみんはどう" },
			damage: 40,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 613748 },
		},
	],
	rarity: "None",
	dexId: [437],
	suffix: "SP",
}

export default card
