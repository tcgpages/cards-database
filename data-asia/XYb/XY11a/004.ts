import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "タマゲタケ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "モンスターボール そっくりの 模様で ポケモンを 誘いこみ 毒の胞子を 吹きかけてくる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "たまあそび" },
			effect: { ja: "この特性は、このカードを手札からベンチに出したとき、1回使える。自分のトラッシュから「モンスターボール」を3枚選び、相手に見せてから、手札に加える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 562622 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562622 },
		},
	],
	rarity: "Common",
	dexId: [590],
}

export default card
