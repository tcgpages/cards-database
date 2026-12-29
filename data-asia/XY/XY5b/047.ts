import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "マリル" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 70,
	types: ["Fairy"],

	description: { ja: "尻尾の 先には 水より 軽い 油が つまっているので 浮き袋の かわりに なるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ころがる" },
			damage: 20,
			cost: ["Fairy", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563801,
				tcgplayer: 603770,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563801,
				tcgplayer: 603770,
			},
		},
	],
	rarity: "Common",
	dexId: [183],
}

export default card
