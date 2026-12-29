import { Card } from "../../../interfaces"
import Set from "../DPt-GBhi"

const card: Card = {
	set: Set,
	name: { ja: "コロボーシ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "あしが みじかく こけそうになるたび かたい しょっかくが こすれあって もっきんのような おとが ひびく。" },
	stage: "Basic",
	level: 4,

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "たたく" },
			damage: 20,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678458,
				tcgplayer: 608956,
			},
		},
	],
	rarity: "None",
	dexId: [401],
}

export default card
