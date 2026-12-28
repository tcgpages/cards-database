import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "チョンチー" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "2つの しょくしゅの さきから プラスと マイナスの でんきを ながして あいてを しびれさせる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ピッカリだま" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669018,
				tcgplayer: 608812,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669018 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669018 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669018 },
		},
	],
	rarity: "Common",
	dexId: [170],
}

export default card
