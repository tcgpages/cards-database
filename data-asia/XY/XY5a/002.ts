import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "モジャンボ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "暖かい 季節に なると 目玉も 隠れてしまうほど 植物の ツルが 伸び続ける。" },
	stage: "Stage1",
	evolveFrom: { ja: "モンジャラ" },

	attacks: [
		{
			name: { ja: "メガドレイン" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
		{
			name: { ja: "くさむすび" },
			damage: "80+",
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンのにげるために必要なエネルギーの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563836,
				tcgplayer: 603708,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563836,
				tcgplayer: 603708,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [465],
}

export default card
