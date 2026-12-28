import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "アーボ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "おとを まったく たてずに くさちの なかを すすむ。ゆだんしている えものに はいごから おそいかかる。" },
	stage: "Basic",
	level: 16,

	attacks: [
		{
			name: { ja: "だっぴ" },
			cost: ["Colorless"],
			effect: { ja: "自分のダメージカウンターを2個とる。" },
		},
		{
			name: { ja: "どくのキバ" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698621,
				tcgplayer: 606829,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698621,
				tcgplayer: 606829,
			},
		},
	],
	rarity: "Common",
	dexId: [23],
}

export default card
