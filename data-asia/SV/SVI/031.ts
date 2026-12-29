import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "リオル" },
	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "喜びや 怒りと いった 感情を 波の形 として 見分ける 不思議な力を 持つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "パンチ" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 761051 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [447],
}

export default card
