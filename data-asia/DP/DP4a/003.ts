import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "スピアー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: { ja: "こうそくで とびまわり どくバリで こうげきしたあと すぐに とびさる せんぽうが とくいわざだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "コクーン" },
	level: 41,

	attacks: [
		{
			name: { ja: "みんなでおそう" },
			damage: "30×",
			cost: ["Grass"],
			effect: { ja: "自分の場の「スピアー」の数×30ダメージ。" },
		},
		{
			name: { ja: "ダブルニードル" },
			damage: "50×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698663,
				tcgplayer: 606746,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698663,
				tcgplayer: 606746,
			},
		},
	],
	rarity: "Rare",
	dexId: [15],
}

export default card
