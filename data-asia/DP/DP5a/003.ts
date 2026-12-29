import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ウツドン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "しょくぶつに そっくりな ポケモン。 ゆだんして ちかよってきた えものに どくのこなを あびせて つかまえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "マダツボミ" },
	level: 23,

	attacks: [
		{
			name: { ja: "どくのこな" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "相手をどくにする。" },
		},
		{
			name: { ja: "はっぱカッター" },
			damage: 40,
			cost: ["Grass", "Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698446,
				tcgplayer: 606945,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698446,
				tcgplayer: 606945,
			},
		},
	],
	rarity: "Common",
	dexId: [70],
}

export default card
