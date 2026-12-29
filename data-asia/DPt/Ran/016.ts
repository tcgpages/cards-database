import { Card } from "../../../interfaces"
import Set from "../Ran"

const card: Card = {
	set: Set,
	name: { ja: "ビーダル" },
	illustrator: "Ransen! PokémonScramble",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ビッパ" },
	level: 22,

	attacks: [
		{
			name: { ja: "ころがる" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675957 },
		},
	],
	rarity: "None",
	dexId: [400],
}

export default card
