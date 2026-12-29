import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ピチュー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ベイビィしんか" },
			effect: {
				ja: "このパワーは、自分の番に1回使うことができる。自分の手札から「ピカチュウ」を1枚選び出し、このポケモンの上にのせ、進化させる。そのとき、このポケモンにのっているダメージカウンターをすべてとりのぞく。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ともだちをよぶ" },
			cost: ["Lightning"],
			effect: { ja: "自分の山札から、雷ポケモン（ポケモンexはのぞく）を1枚選び出し、相手プレイヤーに見せてから、手札に加える。その後、その山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765705 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765705 },
		},
	],
	rarity: "Rare",
	dexId: [172],
}

export default card
