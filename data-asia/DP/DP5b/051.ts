import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ジバコイルLV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 140,
	types: ["Metal"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ジバコイル" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "でんじトランス" },
			effect: {
				ja: "自分の番に何回でも使える。自分のポケモンの雷エネルギーまたは鋼エネルギーを1個選び、自分の別のポケモンにつけ替える。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "サイバーショック" },
			damage: 80,
			cost: ["Lightning", "Metal"],
			effect: { ja: "自分の雷エネルギーと鋼エネルギーを、それぞれ1個ずつトラッシュし、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698429,
				tcgplayer: 606981,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 698429 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [462],
}

export default card
