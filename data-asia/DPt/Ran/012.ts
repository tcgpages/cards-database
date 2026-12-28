import { Card } from "../../../interfaces"
import Set from "../Ran"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオ" },
	illustrator: "Ransen! PokémonScramble",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "リオル" },
	level: 41,

	attacks: [
		{
			name: { ja: "メタルクロー" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
		{
			name: { ja: "はどうほう" },
			damage: 80,
			cost: ["Fighting", "Metal", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675953 },
		},
	],
	rarity: "None",
	dexId: [448],
}

export default card
