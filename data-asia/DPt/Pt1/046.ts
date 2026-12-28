import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ハブネーク" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Basic",
	level: 30,

	attacks: [
		{
			name: { ja: "だっぴ" },
			cost: [],
			effect: { ja: "自分のダメージカウンターを4個とる。" },
		},
		{
			name: { ja: "かんでにげる" },
			damage: 20,
			cost: ["Psychic"],
			effect: { ja: "のぞむなら、自分を自分のベンチポケモンと入れ替えてよい。" },
		},
		{
			name: { ja: "しびれどく" },
			damage: 40,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手をどくにする。コインを1回投げオモテなら、さらに相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678633,
				tcgplayer: 607103,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678633,
				tcgplayer: 607103,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [336],
}

export default card
