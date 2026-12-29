import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "コロボーシ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "あたまを ぜんごに ゆすって しょっかくを ぶつけあうことで もっきんのような おとを ならす。" },
	stage: "Basic",
	level: 9,

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の「たねポケモン」を1枚、自分のベンチに出す。その後、山札を切る。" },
		},
		{
			name: { ja: "ぶつける" },
			damage: 10,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699008,
				tcgplayer: 605763,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699008,
				tcgplayer: 605763,
			},
		},
	],
	rarity: "Common",
	dexId: [401],
}

export default card
