import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "サクラビス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "泳ぐ 姿は とても 優雅。 細い 口で 岩場の すき間に 生えた 海藻を 食べる。" },
	stage: "Stage1",
	evolveFrom: { ja: "パールル" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "α（アルファ）グロウ" },
			effect: { ja: "このポケモンに、手札からエネルギーをつけるとき、同時に2枚までつけられる。（ワザ・特性・トレーナーズでつける場合はのぞく。）" },
		},
	],

	attacks: [
		{
			name: { ja: "ねんりき" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563784,
				tcgplayer: 603755,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563784,
				tcgplayer: 603755,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [368],
}

export default card
