import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "ワンリキー" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "げんこつ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "からてチョップ" },
			damage: "30-",
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784057,
				tcgplayer: 612480,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784057,
				tcgplayer: 612480,
			},
		},
	],
	rarity: "Common",
	dexId: [66],
}

export default card
