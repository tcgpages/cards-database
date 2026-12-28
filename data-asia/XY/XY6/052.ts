import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "オニスズメ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "草むらの 虫などを 食べる。 羽が 短いために いつも 忙しく はばたいている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563661,
				tcgplayer: 603868,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563661,
				tcgplayer: 603868,
			},
		},
	],
	rarity: "Common",
	dexId: [21],
}

export default card
