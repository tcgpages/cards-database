import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ハクリュー" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 80,
	types: ["Dragon"],

	description: { ja: "オーラに 包まれる 神聖な 生き物らしい。 天気を 変える 力を 持つと 言われている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミニリュウ" },

	attacks: [
		{
			name: { ja: "だっぴ" },
			cost: ["Grass"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "たたきつける" },
			damage: "60×",
			cost: ["Grass", "Lightning", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563650,
				tcgplayer: 603817,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563650 },
		},
	],
	rarity: "Common",
	dexId: [148],
}

export default card
