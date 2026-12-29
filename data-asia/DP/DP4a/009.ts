import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "アチャモ" },
	illustrator: "Hiroki Fuchino",
	category: "Pokemon",
	hp: 50,
	types: ["Fire"],

	description: { ja: "たいないで ほのおが もえているので だきしめると とても あたたかい。 １０００どの ひのたまを とばす。" },
	stage: "Basic",
	level: 7,

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 10,
			cost: [],
		},
		{
			name: { ja: "こがす" },
			cost: ["Fire"],
			effect: { ja: "相手をやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698669,
				tcgplayer: 606801,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698669,
				tcgplayer: 606801,
			},
		},
	],
	rarity: "Common",
	dexId: [255],
}

export default card
