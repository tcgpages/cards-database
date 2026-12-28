import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ヒードランLV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ヒードラン" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ねっぷう" },
			effect: {
				ja: "このポケモンがベンチにいるなら、自分の番の終わりに1回使える。その番に、自分の炎または鋼のバトルポケモンのワザで、そのポケモンからトラッシュした基本エネルギーのうち2枚までを選び、そのポケモンにつけなおす。",
			},
		},
		{
			type: "Poke-BODY",
			name: { ja: "ヒートメタル" },
			effect: {
				ja: "相手のやけどのポケモンが進化・退化・レベルアップしても、やけどは回復しない。ポケモンチェックのとき、相手プレイヤーがやけどで投げるコインは、すべてウラとしてあつかう。",
			},
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 690574 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 690574 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [485],
}

export default card
