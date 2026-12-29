import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "クラブ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "すなはまに あなを ほって くらす。 ハサミは たたかいで とれても また はえてきて もとどおり。" },
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "はさむ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ハサミギロチン" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698605,
				tcgplayer: 606847,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698605 },
		},
	],
	rarity: "Common",
	dexId: [98],
}

export default card
