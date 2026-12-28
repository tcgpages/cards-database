import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "カブト" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "３おくねんまえの すなはまで くらしていたと かんがえられている。 かたい カラが みを まもる。" },
	stage: "Stage1",
	evolveFrom: { ja: "こうらの化石" },
	level: 38,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "たいこのみちびき" },
			effect: {
				ja: "自分の番に1回使える。コインを1回投げオモテなら、自分の山札から、「かいの化石」「こうらの化石」「ひみつのコハク」のうち1枚を選び、自分のベンチに出す。その後、山札を切る。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "こうらアタック" },
			damage: 20,
			cost: ["Fighting"],
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698631,
				tcgplayer: 606844,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698631,
				tcgplayer: 606844,
			},
		},
	],
	rarity: "Common",
	dexId: [140],
}

export default card
