import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ヌケニン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "ぬけがらが たましいを やどした。 せなかの すきまから のぞきこむと たましいを すわれてしまうらしい。" },
	stage: "Stage1",
	evolveFrom: { ja: "ツチニン" },
	level: 34,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "うらむ" },
			effect: {
				ja: "相手の番に、ワザのダメージで、このポケモンの残りHPがなくなったとき、1回使える。そのワザを使ったポケモンと、そのポケモンと同じ名前の相手のポケモン全員に、ダメージカウンターを、それぞれ4個ずつのせる。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "のろいまどわす" },
			cost: ["Colorless"],
			effect: { ja: "相手にダメージカウンターを3個のせる。自分にダメージカウンターがのっているなら、相手をこんらんにする。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698326,
				tcgplayer: 606999,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698326,
				tcgplayer: 606999,
			},
		},
	],
	rarity: "Rare",
	dexId: [292],
}

export default card
