import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ムチュール" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "なんでも くちびるで ふれてみて たしかめる。すきな ものも きらいな ものも くちびるが おぼえている。" },
	stage: "Basic",
	level: 6,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ベイビィしんか" },
			effect: { ja: "自分の番に1回使える。自分の手札の「ルージュラ」を1枚、このポケモンの上にのせ、進化させる。そのとき、このポケモンのダメージカウンターをすべてとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "サイコキッス" },
			cost: [],
			effect: { ja: "コインを1回投げオモテなら、相手の場の特殊エネルギーを1個選び、相手の山札にもどし、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698828 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698828,
				tcgplayer: 605977,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [238],
}

export default card
