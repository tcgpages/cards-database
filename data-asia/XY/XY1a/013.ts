import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "フォッコ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 50,
	types: ["Fire"],

	description: { ja: "小枝を 食べると 元気になって 摂氏２００度を 超える 熱気を 大きな 耳から 噴き出す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おにび" },
			damage: 20,
			cost: ["Fire"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564503,
				tcgplayer: 603091,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564503,
				tcgplayer: 603091,
			},
		},
	],
	rarity: "Common",
	dexId: [653],
}

export default card
