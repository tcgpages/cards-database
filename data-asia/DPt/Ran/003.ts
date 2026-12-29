import { Card } from "../../../interfaces"
import Set from "../Ran"

const card: Card = {
	set: Set,
	name: { ja: "キュウコン" },
	illustrator: "Ransen! PokémonScramble",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "ロコン" },
	level: 42,

	attacks: [
		{
			name: { ja: "ほのおのしっぽ" },
			damage: 60,
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675944 },
		},
	],
	rarity: "None",
	dexId: [38],
}

export default card
