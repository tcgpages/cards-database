import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ビードル" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "まいにち じぶんと おなじ おもさの はっぱを たべる。あたまの ハリで おそってきた てきを げきたい。" },
	stage: "Basic",
	level: 5,

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の「たねポケモン」を1枚、自分のベンチに出す。その後、山札を切る。" },
		},
		{
			name: { ja: "いとをはく" },
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698661,
				tcgplayer: 606811,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698661,
				tcgplayer: 606811,
			},
		},
	],
	rarity: "Common",
	dexId: [13],
}

export default card
