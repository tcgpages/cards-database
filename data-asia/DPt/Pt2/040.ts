import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ニドリーノ" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ニドラン♂" },
	level: 30,

	attacks: [
		{
			name: { ja: "どくどく" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手をどくにする。ポケモンチェックのとき、このどくでのせるダメージカウンターの数は2個になる。" },
		},
		{
			name: { ja: "やつあたり" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "ダメージカウンターがのっていない相手のポケモン1匹に、40ダメージ。" },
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
				cardmarket: 678120,
				tcgplayer: 607156,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678120,
				tcgplayer: 607156,
			},
		},
	],
	rarity: "Common",
	dexId: [33],
}

export default card
