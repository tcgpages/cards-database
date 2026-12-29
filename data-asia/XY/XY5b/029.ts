import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "サクラビス" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "泳ぐ 姿は とても 優雅。 細い 口で 岩場の すき間に 生えた 海藻を 食べる。" },
	stage: "Stage1",
	evolveFrom: { ja: "パールル" },

	attacks: [
		{
			name: { ja: "ゆうわく" },
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },
		},
		{
			name: { ja: "サイコキネシス" },
			damage: "30+",
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563783,
				tcgplayer: 603754,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563783,
				tcgplayer: 603754,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [368],
}

export default card
