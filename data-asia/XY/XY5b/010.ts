import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "シードラ" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "羽と 尻尾を 素早く 動かし 前を 向いたまま 後ろへ 泳ぐこともできる ポケモン。" },
	stage: "Stage1",
	evolveFrom: { ja: "タッツー" },

	attacks: [
		{
			name: { ja: "きぜつばり" },
			damage: "10+",
			cost: ["Water"],
			effect: { ja: "コインを2回投げ、すべてオモテなら、40ダメージを追加。" },
		},
		{
			name: { ja: "みずでっぽう" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563764,
				tcgplayer: 603780,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563764,
				tcgplayer: 603780,
			},
		},
	],
	rarity: "Common",
	dexId: [117],
}

export default card
