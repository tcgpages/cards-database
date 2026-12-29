import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ビッパ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "あくび" },
			cost: ["Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "すてばち" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手に30ダメージ。ウラなら、自分に10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690637,
				tcgplayer: 608112,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690637,
				tcgplayer: 608112,
			},
		},
	],
	rarity: "Common",
	dexId: [399],
}

export default card
