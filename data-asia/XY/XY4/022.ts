import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ママンボウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "大海原を 漂って 暮らす。 傷ついた ポケモンを 見つけると 抱きかかえて 岸まで 運ぶ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふかくもぐる" },
			cost: ["Water"],
			effect: { ja: "このポケモンのHPを「30」回復する。このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "なみのり" },
			damage: 80,
			cost: ["Water", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563980,
				tcgplayer: 603545,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563980 },
		},
	],
	rarity: "Common",
	dexId: [594],
}

export default card
