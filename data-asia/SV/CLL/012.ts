import { Card } from "../../../interfaces"
import Set from "../CLL"

const card: Card = {
	set: Set,
	name: { ja: "サンダー" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんきショック" },
			damage: 20,
			cost: ["Lightning"],
		},
		{
			name: { ja: "ドリルくちばし" },
			damage: 120,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744603,
				tcgplayer: 591920,
			},
		},
	],
	rarity: "None",
	dexId: [145],
}

export default card
