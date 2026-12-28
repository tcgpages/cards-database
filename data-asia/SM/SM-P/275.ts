import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "シャワーズ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "綺麗な 水辺が 主な 棲み処。 外敵に 襲われそうに なると 水に 飛び込み 姿を 隠す。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "みずでっぽう" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
		{
			name: { ja: "バブルドレイン" },
			damage: 80,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598352,
				cardmarket: 469934,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [134],
}

export default card
