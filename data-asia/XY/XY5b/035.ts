import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ランターン" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 100,
	types: ["Lightning"],

	description: { ja: "まぶしい 光を 放って 相手の 目を くらませ 動けない あいだに まるのみに してしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "チョンチー" },

	attacks: [
		{
			name: { ja: "ダイビング" },
			damage: 40,
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "とっしん" },
			damage: 80,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563789,
				tcgplayer: 603764,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563789,
				tcgplayer: 603764,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [171],
}

export default card
