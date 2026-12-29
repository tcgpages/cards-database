import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "エリキテル" },
	illustrator: "Mina Nakai",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "太陽発電の 仕組みを もつ。 発電を じゃま されると ストレスで 弱ってしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "エレキボール" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 681839 },
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [694],
}

export default card
