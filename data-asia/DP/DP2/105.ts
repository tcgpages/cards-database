import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ココドラ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 50,
	types: ["Metal"],

	description: { ja: "ふだんは やまおくで くらしているが おなかが すくと ふもとに あらわれ せんろや くるまを たべてしまう。" },
	stage: "Basic",
	level: 15,

	attacks: [
		{
			name: { ja: "こうてつタックル" },
			damage: 30,
			cost: ["Metal", "Colorless"],
			effect: { ja: "自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699099,
				tcgplayer: 605772,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699099,
				tcgplayer: 605772,
			},
		},
	],
	rarity: "Common",
	dexId: [304],
}

export default card
