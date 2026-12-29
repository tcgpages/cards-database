import { Card } from "../../../interfaces"
import Set from "../Ran"

const card: Card = {
	set: Set,
	name: { ja: "ディグダ" },
	illustrator: "Ransen! PokémonScramble",
	category: "Pokemon",
	hp: 30,
	types: ["Fighting"],
	stage: "Basic",
	level: 6,

	attacks: [
		{
			name: { ja: "あなをほる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675952 },
		},
	],
	rarity: "None",
	dexId: [50],
}

export default card
