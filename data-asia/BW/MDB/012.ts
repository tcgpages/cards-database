import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "シビビール" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "丸い 模様が 発電 器官。 相手に 巻きついてから 模様を 押しつけて 電気を 流すのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "シビシラス" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "エレキダイナモ" },
			effect: { ja: "自分のトラッシュから雷エネルギーを1枚選び、自分のベンチポケモンにつける。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ライトニングボール" },
			damage: 50,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604794,
				cardmarket: 568207,
			},
		},
	],
	rarity: "None",
	dexId: [603],
}

export default card
