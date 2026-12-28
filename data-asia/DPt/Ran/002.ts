import { Card } from "../../../interfaces"
import Set from "../Ran"

const card: Card = {
	set: Set,
	name: { ja: "チェリム" },
	illustrator: "Ransen! PokémonScramble",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "チェリンボ" },
	level: 28,

	attacks: [
		{
			name: { ja: "ソーラービーム" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675943 },
		},
	],
	rarity: "None",
	dexId: [421],
}

export default card
