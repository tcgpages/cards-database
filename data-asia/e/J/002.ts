import { Card } from "../../../interfaces"
import Set from "../J"

const card: Card = {
	set: Set,
	name: { ja: "ラティアスとラティオス" },
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	attacks: [
		{
			name: { ja: "ひかりのみちびき" },
			damage: 100,
			cost: ["Psychic", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 613697,
				cardmarket: 571052,
			},
			size: "jumbo",
		},
	],
	rarity: "Promo",
	dexId: [380, 381],
}

export default card
