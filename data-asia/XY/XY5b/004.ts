import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ハスボー" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "きれいな 水を 探して 歩く。 長い 時間 水を 飲まないと 頭の 葉っぱが 枯れてしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たたく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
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
				cardmarket: 563758,
				tcgplayer: 603766,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563758,
				tcgplayer: 603766,
			},
		},
	],
	rarity: "Common",
	dexId: [270],
}

export default card
