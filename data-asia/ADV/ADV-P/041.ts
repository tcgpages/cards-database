import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "チリーン" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はんきょうおん" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "いやしのねいろ" },
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613598,
				cardmarket: 571028,
			},
		},
	],
	rarity: "Promo",
	dexId: [358],
}

export default card
