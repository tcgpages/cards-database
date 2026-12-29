import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "エレキッド" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 40,
	types: ["Lightning"],

	description: { ja: "りょううでを ぐるぐる ふりまわして でんきを はっせいさせる。しかし つくった でんきは ためておけない。" },
	stage: "Basic",
	level: 6,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ベイビィしんか" },
			effect: { ja: "自分の番に1回使える。自分の手札の「エレブー」を1枚、このポケモンの上にのせ、進化させる。そのとき、このポケモンのダメージカウンターをすべてとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "コンセント" },
			cost: [],
			effect: { ja: "自分の山札の雷エネルギーを1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [239],
}

export default card
