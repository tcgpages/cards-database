import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "コロボーシ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "しょっかく どうしが ぶつかると コロン コロンと もっきんに にた ねいろを かなでる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たたく" },
			damage: 30,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668792,
				tcgplayer: 608384,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668792 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668792,
				tcgplayer: 608465,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668792 },
		},
	],
	rarity: "Common",
	dexId: [401],
}

export default card
