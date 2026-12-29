import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "ラプラス" },
	illustrator: "kodama",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "人を 乗せて 泳ぐのが 好き。 アローラ地方 では 大切な 水上の 交通 手段。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アクアウェーブ" },
			damage: 80,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564710 },
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [131],
}

export default card
