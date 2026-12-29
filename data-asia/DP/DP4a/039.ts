import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "クレセリアLV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "クレセリア" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "まんげつのまい" },
			effect: {
				ja: "自分の番に1回使える。自分または相手のポケモンのダメージカウンターを1個選び、自分または相手の別のポケモンにのせ替える。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ムーンスキップ" },
			damage: 40,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "このワザのダメージで、相手をきぜつさせたなら、自分がサイドをとるとき、さらにサイドを1枚とる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698699,
				tcgplayer: 606751,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698699,
				tcgplayer: 606751,
			},
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [488],
}

export default card
