import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "バチュル" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 30,
	types: ["Lightning"],

	description: { ja: "体の 大きな ポケモンに とりついて 静電気を 吸い取り 蓄電袋に 電気を ためる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "くっつく" },
			damage: 10,
			cost: ["Lightning"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562639,
				tcgplayer: 603226,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562639 },
		},
	],
	rarity: "Common",
	dexId: [595],
}

export default card
