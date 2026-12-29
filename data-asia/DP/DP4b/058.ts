import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "ザングース" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "なんせだいにも わたって ハブネークと たたかってきた。 するどい ツメが さいだいの ぶき。" },
	stage: "Basic",
	level: 23,

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "カッティングクロー" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手の場に「ハブネーク」がいるなら、50ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698648,
				tcgplayer: 606878,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698648,
				tcgplayer: 606878,
			},
		},
	],
	rarity: "Common",
	dexId: [335],
}

export default card
