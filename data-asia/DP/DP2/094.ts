import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ナマケロ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "1にちのうち ほとんどの じかんを ねころがって すごす。その ようすを みていると ねむけに おそわれる。" },
	stage: "Basic",
	level: 7,

	attacks: [
		{
			name: { ja: "ねむけ" },
			cost: ["Colorless"],
			effect: { ja: "自分と相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699088,
				tcgplayer: 605796,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699088,
				tcgplayer: 605796,
			},
		},
	],
	rarity: "Common",
	dexId: [287],
}

export default card
