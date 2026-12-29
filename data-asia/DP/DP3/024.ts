import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ウインディ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "いふうどうどうとした すがたは ふるくから ひとびとの こころを とりこにしてきた。" },
	stage: "Stage1",
	evolveFrom: { ja: "ガーディ" },
	level: 48,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "フレイムダッシュ" },
			effect: {
				ja: "自分の番に、このカードを手札から出してベンチポケモンを進化させたとき、1回使える。自分のバトルポケモン1匹を、このポケモンと入れ替える。その場合、のぞむなら、入れ替えたポケモンのエネルギーを好きなだけ選び、このポケモンにつけ替えてよい。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "もうかのとっしん" },
			damage: 120,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "自分にも40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698792 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698792 },
		},
	],
	rarity: "Rare",
	dexId: [59],
}

export default card
