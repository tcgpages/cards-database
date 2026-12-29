import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "サーナイトLV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "サーナイト" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "テレポーテーション" },
			effect: { ja: "自分の番に1回使える。自分のバトルポケモン、または自分のベンチポケモンを1匹選び、このポケモンと入れ替える。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "しとめる" },
			cost: ["Psychic", "Psychic"],
			effect: { ja: "自分以外の、おたがいのポケモン全員の中から、残りHPが一番少ないポケモンのうち1匹を選び、きぜつさせる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698628 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698628,
				tcgplayer: 606833,
			},
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [282],
}

export default card
