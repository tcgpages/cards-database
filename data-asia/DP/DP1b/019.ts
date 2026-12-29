import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ドダイトスLV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 160,
	types: ["Grass"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ドダイトス" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "もりのざわめき" },
			effect: {
				ja: "自分のサイドの枚数が、相手のサイドの枚数より多いなら、自分の番に1回使える。相手のベンチポケモンを1匹選び、相手のバトルポケモンと入れ替える。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ばくしん" },
			damage: 100,
			cost: ["Grass", "Grass", "Grass", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、30ダメージ。自分にも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
		},
		{ type: "holo" },
	],
	rarity: "Rare Holo LV.X",
	dexId: [389],
}

export default card
