import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "マンキー" },
	illustrator: "Sachiko Adachi",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],

	description: { ja: "いつも おこっている。 てごろな えものを みかけると むれを なして おそいかかる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "パンチ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "からてチョップ" },
			damage: "40-",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージぶん、このワザのダメージは小さくなる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669956,
				tcgplayer: 608045,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669956,
				tcgplayer: 608132,
			},
		},
	],
	rarity: "Common",
	dexId: [56],
}

export default card
