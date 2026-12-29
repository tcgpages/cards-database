import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "フカマル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 50,
	types: ["Dragon"],

	description: { ja: "大口を 使った 攻撃は 威力 十分だが まだ うまく戦えず 自分も傷つく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "かじる" },
			damage: 20,
			cost: ["Water", "Fighting"],
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569112,
				tcgplayer: 601496,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569112,
				tcgplayer: 601496,
			},
		},
	],
	rarity: "Common",
	dexId: [443],
}

export default card
