import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ピチュー" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 40,
	types: ["Lightning"],

	description: { ja: "ほっぺたの でんきぶくろが まだ ちいさいので でんきを たくさん ためられない。" },
	stage: "Basic",
	level: 6,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ベイビィしんか" },
			effect: { ja: "自分の番に1回使える。自分の手札の「ピカチュウ」を1枚、このポケモンの上にのせ、進化させる。そのとき、このポケモンのダメージカウンターをすべてとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "チュピッ" },
			damage: 20,
			cost: [],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699041,
				tcgplayer: 605859,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699041,
				tcgplayer: 605859,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [172],
}

export default card
