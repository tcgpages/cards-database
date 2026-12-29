import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "カラナクシ ひがしのうみ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],
	stage: "Basic",
	level: 21,

	attacks: [
		{
			name: { ja: "ざわめく" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のポケモン全員に、ダメージカウンターを、それぞれ1個ずつのせる。" },
		},
		{
			name: { ja: "しおみず" },
			cost: ["Water"],
			effect: { ja: "ダメージカウンターがのっている相手のポケモン1匹に、20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678102,
				tcgplayer: 607160,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678102,
				tcgplayer: 607160,
			},
		},
	],
	rarity: "Common",
	dexId: [422],
}

export default card
