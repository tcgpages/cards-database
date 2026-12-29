import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ミノムッチ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "戦いで ミノが 壊れてしまうと 近くにある 材料で ミノを すぐに 作り直す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶらさがる" },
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
				cardmarket: 562944,
				tcgplayer: 602886,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562944 },
		},
	],
	rarity: "Common",
	dexId: [412],
}

export default card
