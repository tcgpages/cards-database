import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ネオラント" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ケイコウオ" },
	level: 38,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ヒレのかがやき" },
			effect: {
				ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。相手の手札を見る。相手のベンチに空きがあれば、その中の「たねポケモン」を1枚、ベンチに出す。その後、そのポケモンをバトルポケモンと入れ替える。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "すばやくおよぐ" },
			cost: [],
			effect: { ja: "相手のポケモン1匹に、弱点・抵抗力に関係なく、20ダメージ。" },
		},
		{
			name: { ja: "ゆうがにおよぐ" },
			damage: 30,
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690579,
				tcgplayer: 608170,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 690579,
				tcgplayer: 608170,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [457],
}

export default card
