import { Card } from "../../../interfaces"
import Set from "../Ran"

const card: Card = {
	set: Set,
	name: { ja: "トリデプス" },
	illustrator: "Ransen! PokémonScramble",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],
	stage: "Stage2",
	evolveFrom: { ja: "タテトプス" },
	level: 49,

	attacks: [
		{
			name: { ja: "かいりき" },
			damage: 40,
			cost: ["Metal", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675955 },
		},
	],
	rarity: "None",
	dexId: [411],
}

export default card
