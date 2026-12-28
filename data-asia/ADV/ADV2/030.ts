import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "ヨマワル" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 40,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おどろかす" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "あやしいひかり" },
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784404,
				tcgplayer: 613546,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784404,
				tcgplayer: 613546,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [355],
}

export default card
