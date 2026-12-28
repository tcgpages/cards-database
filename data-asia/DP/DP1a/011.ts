import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "ナエトル" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "つちで できた せなかの こうらは みずを のむと さらに かたくなる。みずうみの ほとりで くらしている。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: [],
		},
		{
			name: { ja: "はっぱカッター" },
			damage: 20,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Common",
	dexId: [387],
}

export default card
