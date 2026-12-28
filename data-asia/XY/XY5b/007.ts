import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "アメタマ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "水面を 滑るように 歩く。 頭の 先から 甘い においを 出して 獲物を 誘う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふむ" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563761,
				tcgplayer: 603790,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563761,
				tcgplayer: 603790,
			},
		},
	],
	rarity: "Common",
	dexId: [283],
}

export default card
