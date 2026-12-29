import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "リククラゲ" },
	illustrator: "DOM",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "森の奥に 集団で 暮らす コロニーを 作る。 よそ者が 近寄ることを ひどく 嫌う。" },
	stage: "Stage1",
	evolveFrom: { ja: "ノノクラゲ" },

	attacks: [
		{
			name: { ja: "メガドレイン" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "ウィップスマッシュ" },
			damage: 90,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 761026 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [949],
}

export default card
