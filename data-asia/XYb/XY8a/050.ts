import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "ヨルノズク" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "物事を 考え出すと 首を １８０度 回転させて 頭の 働きを 高める。" },
	stage: "Stage1",
	evolveFrom: { ja: "ホーホー" },

	attacks: [
		{
			name: { ja: "スカイハイ" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "おたがいの手札を見せ合い、その中にあるグッズの枚数×20ダメージ。" },
		},
		{
			name: { ja: "スピードひこう" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563368,
				tcgplayer: 604030,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563368 },
		},
	],
	rarity: "Uncommon",
	dexId: [164],
}

export default card
