import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "フーディン四 LV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "フーディン四" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ダメージスイッチ" },
			effect: {
				ja: "自分の番に何回でも使える。自分のSPポケモンのダメージカウンターを1個選び、自分の別のSPポケモンにのせ替える。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "マインドショック" },
			damage: 50,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "このワザは、相手の弱点・抵抗力に関係なく、ダメージを与える。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
		},
		{ type: "holo" },
	],
	rarity: "Rare Holo LV.X",
	dexId: [65],
	suffix: "SP",
}

export default card
