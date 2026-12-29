import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "タマンタ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 40,
	types: ["Water"],

	description: { ja: "2ほんの しょっかくで かいすいの びみょうな うごきを キャッチする。ひとなつっこい ポケモン。" },
	stage: "Basic",
	level: 6,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ベイビィしんか" },
			effect: { ja: "自分の番に1回使える。自分の手札の「マンタイン」を1枚、このポケモンの上にのせ、進化させる。そのとき、このポケモンのダメージカウンターをすべてとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "たすけをよぶ" },
			cost: [],
			effect: { ja: "自分の山札の水の「たねポケモン」を1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [458],
}

export default card
