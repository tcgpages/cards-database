import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "カイリューEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "らんにゅう" },
			effect: {
				ja: "この特性は、このカードを手札からベンチに出したとき、1回使える。自分の場のポケモンについている基本エネルギーを好きなだけ選び、このポケモンにつけ替える。つけ替えた場合、このポケモンをバトルポケモンと入れ替える。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ジェットソニック" },
			damage: "80+",
			cost: ["Grass", "Grass", "Lightning"],
			effect: { ja: "のぞむなら、このポケモンについているエネルギーを1個選び、トラッシュしてよい。その場合、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564124,
				tcgplayer: 603455,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564124 },
		},
	],
	rarity: "Double rare",
	dexId: [149],
}

export default card
