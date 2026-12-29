import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "コイキング" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 30,
	types: ["Water"],
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "なみしぶき" },
			cost: [],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数ぶんのカードを、自分の山札から引く。" },
		},
		{
			name: { ja: "はねる" },
			damage: 10,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690575,
				tcgplayer: 608178,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690575,
				tcgplayer: 608178,
			},
		},
	],
	rarity: "Common",
	dexId: [129],
}

export default card
