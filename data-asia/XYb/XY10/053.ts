import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "プクリン" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 100,
	types: ["Fairy"],

	description: { ja: "ボディーに 弾力性が あり 怒らせると 息を 吸いこんで どんどん 大きく ふくらむ。" },
	stage: "Stage1",
	evolveFrom: { ja: "プリン" },

	attacks: [
		{
			name: { ja: "ふくらむ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-30」される。" },
		},
		{
			name: { ja: "おうふくビンタ" },
			damage: "60×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 562995 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562995 },
		},
	],
	rarity: "Uncommon",
	dexId: [40],
}

export default card
