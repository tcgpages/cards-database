import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "キングラー" },
	illustrator: "match",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "硬い ハサミは １万馬力の パワーを 持っているが 大きすぎて 動きが 鈍い。" },
	stage: "Stage1",
	evolveFrom: { ja: "クラブ" },

	attacks: [
		{
			name: { ja: "ガードクロー" },
			damage: 20,
			cost: ["Water"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-20」される。" },
		},
		{
			name: { ja: "クラブハンマー" },
			damage: 100,
			cost: ["Water", "Water", "Water", "Water"],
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
				cardmarket: 563972,
				tcgplayer: 603591,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563972 },
		},
	],
	rarity: "Common",
	dexId: [99],
}

export default card
