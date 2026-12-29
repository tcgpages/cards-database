import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "メグロコ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "砂の 中に 潜り 目と 鼻を 外に 出して 移動する。 黒い 膜が 目を 守る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "やみのキバ" },
			damage: 50,
			cost: ["Darkness", "Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564524,
				tcgplayer: 603112,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564524,
				tcgplayer: 603112,
			},
		},
	],
	rarity: "Common",
	dexId: [551],
}

export default card
