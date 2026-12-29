import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "コロボーシ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],
	stage: "Basic",
	level: 6,

	attacks: [
		{
			name: { ja: "こもりうた" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "ころがる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678593,
				tcgplayer: 607027,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678593,
				tcgplayer: 607027,
			},
		},
	],
	rarity: "Common",
	dexId: [401],
}

export default card
