import { Card } from "../../../interfaces"
import Set from "../Ran"

const card: Card = {
	set: Set,
	name: { ja: "サンダー" },
	illustrator: "Ransen! PokémonScramble",
	category: "Pokemon",
	hp: 100,
	types: ["Lightning"],
	stage: "Basic",
	level: 41,

	attacks: [
		{
			name: { ja: "ドリルくちばし" },
			damage: 70,
			cost: ["Lightning", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675949 },
		},
	],
	rarity: "None",
	dexId: [145],
}

export default card
