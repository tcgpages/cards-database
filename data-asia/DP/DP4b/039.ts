import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "マンキー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],

	description: { ja: "きのうえで せいかつしている。 むれの １ぴきが おこりはじめると ぜんいんが いみもなく あばれだす。" },
	stage: "Basic",
	level: 14,

	attacks: [
		{
			name: { ja: "なぐる" },
			damage: 10,
			cost: ["Fighting"],
		},
		{
			name: { ja: "いかり" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698629,
				tcgplayer: 606856,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698629,
				tcgplayer: 606856,
			},
		},
	],
	rarity: "Common",
	dexId: [56],
}

export default card
