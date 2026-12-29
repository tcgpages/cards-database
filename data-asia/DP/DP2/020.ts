import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ブビィ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 40,
	types: ["Fire"],

	description: { ja: "たいおんは やく600ど。 くちから きいろい ほのおを だしていれば げんきな しょうこ。" },
	stage: "Basic",
	level: 5,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ベイビィしんか" },
			effect: { ja: "自分の番に1回使える。自分の手札の「ブーバー」を1枚、このポケモンの上にのせ、進化させる。そのとき、このポケモンのダメージカウンターをすべてとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "こげこげ" },
			cost: [],
			effect: { ja: "コインを1回投げオモテなら、相手をやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699014,
				tcgplayer: 605871,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699014,
				tcgplayer: 605871,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [240],
}

export default card
