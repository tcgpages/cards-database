import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "ゼニガメ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613639,
				cardmarket: 571042,
			},
		},
	],
	rarity: "Promo",
	dexId: [7],
}

export default card
