import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ミミロル" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],
	stage: "Basic",
	level: 17,

	attacks: [
		{
			name: { ja: "うさぎとび" },
			cost: ["Colorless"],
			effect: { ja: "ダメージカウンターがのっていない相手のポケモン1匹に、20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676223,
				tcgplayer: 607660,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676223,
				tcgplayer: 607660,
			},
		},
	],
	rarity: "Common",
	dexId: [427],
}

export default card
