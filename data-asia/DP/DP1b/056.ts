import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ソーナノ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 40,
	types: ["Psychic"],

	description: { ja: "なかまたちと おしくらまんじゅうを やることで がまんづよく そだつ。あまい くだものが だいこうぶつ。" },
	stage: "Basic",
	level: 6,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ベイビィしんか" },
			effect: { ja: "自分の番に1回使える。自分の手札の「ソーナンス」を1枚、このポケモンの上にのせ、進化させる。そのとき、このポケモンのダメージカウンターをすべてとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "おどろかす" },
			cost: [],
			effect: { ja: "相手の手札から、オモテを見ないでカードを1枚選ぶ。その後、そのカードを見てから相手の山札にもどし、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Rare",
	dexId: [360],
}

export default card
