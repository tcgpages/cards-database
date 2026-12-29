import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "ヒメグマ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "食べ物が 減る 冬の前に あちこちに 食べ物を 隠す 習性を 持っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はねまわる" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563369,
				tcgplayer: 604048,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563369 },
		},
	],
	rarity: "Common",
	dexId: [216],
}

export default card
