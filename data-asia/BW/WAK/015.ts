import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "ケルディオ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "覚悟を 決めることで 全身に 力が みなぎって すばやくなり 飛び跳ねると 残像が みえる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スパイラルドレイン" },
			damage: 20,
			cost: ["Water", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
		{
			name: { ja: "スライスブレード" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 567917 },
		},
	],
	rarity: "None",
	dexId: [647],
}

export default card
