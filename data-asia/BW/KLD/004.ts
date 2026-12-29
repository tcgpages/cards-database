import { Card } from "../../../interfaces"
import Set from "../KLD"

const card: Card = {
	set: Set,
	name: { ja: "ケルディオ" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],

	description: { ja: "海や 川など 水面を 走り 世界中を 駆け巡る。 美しい 水辺に 現れる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スライスブレード" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
		{
			name: { ja: "ハイドロポンプ" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 604840,
				cardmarket: 568943,
			},
		},
	],
	rarity: "None",
	dexId: [647],
}

export default card
