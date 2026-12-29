import { Card } from "../../../interfaces"
import Set from "../HS"

const card: Card = {
	set: Set,
	name: { ja: "ママンボウ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "大海原を 漂って 暮らす。 傷ついた ポケモンを 見つけると 抱きかかえて 岸まで 運ぶ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "スプラッシュ" },
			damage: 60,
			cost: ["Water", "Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [{ type: "normal" }],
	rarity: "None",
	dexId: [594],
}

export default card
