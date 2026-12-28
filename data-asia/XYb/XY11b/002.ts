import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "モジャンボ" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "暖かい 季節に なると 目玉も 隠れてしまうほど 植物の ツルが 伸び続ける。" },
	stage: "Stage1",
	evolveFrom: { ja: "モンジャラ" },

	attacks: [
		{
			name: { ja: "リーフストーム" },
			damage: 80,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "自分の草ポケモン全員のHPを、それぞれ「40」回復する。" },
		},
		{
			name: { ja: "ウィップダウン" },
			damage: "110+",
			cost: ["Grass", "Grass", "Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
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
				cardmarket: 562561,
				tcgplayer: 603314,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562561 },
		},
	],
	rarity: "Uncommon",
	dexId: [465],
}

export default card
