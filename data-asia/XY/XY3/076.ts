import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ナマケロ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "ナマケロの 怠けた 様子は 見ている 人の 怠け心を 存分に 刺激するのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おおあくび" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "おたがいのバトルポケモンを、それぞれねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564131,
				tcgplayer: 603527,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564131 },
		},
	],
	rarity: "Common",
	dexId: [287],
}

export default card
