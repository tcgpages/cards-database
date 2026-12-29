import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "クルマユ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "クルマユの 住む 森は 草木が よく 育つ。 クルマユが 落ち葉を 栄養分に 変えているのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "クルミル" },

	attacks: [
		{
			name: { ja: "くさごもり" },
			cost: ["Grass"],
			effect: { ja: "このポケモンのHPを「40」回復する。" },
		},
		{
			name: { ja: "はっぱカッター" },
			damage: 20,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569992,
				tcgplayer: 600833,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569992,
				tcgplayer: 600833,
			},
		},
	],
	rarity: "Common",
	dexId: [541],
}

export default card
