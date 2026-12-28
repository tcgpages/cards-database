import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "タマザラシ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],
	stage: "Basic",
	level: 18,

	attacks: [
		{
			name: { ja: "こなゆき" },
			cost: ["Water"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "アイスボール" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678096,
				tcgplayer: 607163,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678096,
				tcgplayer: 607163,
			},
		},
	],
	rarity: "Common",
	dexId: [363],
}

export default card
