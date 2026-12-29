import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ママンボウ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "大海原を 漂って 暮らす。 傷ついた ポケモンを 見つけると 抱きかかえて 岸まで 運ぶ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずのはどう" },
			damage: 20,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "ハイドロポンプ" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569934,
				tcgplayer: 600845,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569934,
				tcgplayer: 600845,
			},
		},
	],
	rarity: "Common",
	dexId: [594],
}

export default card
