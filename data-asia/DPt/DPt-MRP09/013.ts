import { Card } from "../../../interfaces"
import Set from "../DPt-MRP09"

const card: Card = {
	set: Set,
	name: { ja: "グレッグルM" },
	illustrator: "2009 Pikachu Project",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",
	level: 38,

	attacks: [
		{
			name: { ja: "どくづき" },
			damage: 30,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 613751 },
		},
	],
	rarity: "None",
	dexId: [453],
	suffix: "SP",
}

export default card
