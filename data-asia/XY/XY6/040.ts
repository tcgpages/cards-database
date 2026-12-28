import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ミニリュウ" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 50,
	types: ["Dragon"],

	description: { ja: "脱皮を 繰り返しては どんどん 大きくなる 生命力 あふれる ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっかける" },
			damage: 10,
			cost: ["Grass"],
		},
		{
			name: { ja: "たたきつける" },
			damage: "20×",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563649,
				tcgplayer: 603820,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563649,
				tcgplayer: 603820,
			},
		},
	],
	rarity: "Common",
	dexId: [147],
}

export default card
