import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ピンプク" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "しろくて まるいものが だいすき。 ラッキーの まねをして タマゴに そっくりな いしを かかえている。" },
	stage: "Basic",
	level: 8,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ベイビィしんか" },
			effect: { ja: "自分の番に1回使える。自分の手札の「ラッキー」を1枚、このポケモンの上にのせ、進化させる。そのとき、このポケモンのダメージカウンターをすべてとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ぴんぴん" },
			cost: [],
			effect: { ja: "自分のポケモン1匹から、ダメージカウンターを2個とる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699080,
				tcgplayer: 605865,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699080,
				tcgplayer: 605865,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [440],
}

export default card
