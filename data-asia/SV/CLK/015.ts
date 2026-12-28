import { Card } from "../../../interfaces"
import Set from "../CLK"

const card: Card = {
	set: Set,
	name: { ja: "マチスのコラッタ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きあいだめ" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "かじる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744640,
				tcgplayer: 591889,
			},
		},
	],
	rarity: "None",
	dexId: [19],
}

export default card
