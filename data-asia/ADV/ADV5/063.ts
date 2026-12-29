import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "ドゴーム" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ゴニョニョ" },

	attacks: [
		{
			name: { ja: "だみごえ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "なぐる" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784076 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784076 },
		},
	],
	rarity: "Rare",
	dexId: [294],
}

export default card
