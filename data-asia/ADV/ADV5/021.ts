import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "ドククラゲ" },
	illustrator: "Hisao Nakamura",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "メノクラゲ" },

	attacks: [
		{
			name: { ja: "あやしいしょくしゅ" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "どくどく" },
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784018 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784018 },
		},
	],
	rarity: "Rare",
	dexId: [73],
}

export default card
