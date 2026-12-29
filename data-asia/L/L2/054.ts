import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "コラッタ" },
	illustrator: "Sachiko Adachi",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],

	description: { ja: "たべるものが あるところなら どこにだって せいそくする。 1にちじゅう エサを さがしている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 20,
			cost: ["Colorless"],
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
				cardmarket: 669056,
				tcgplayer: 608848,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669056 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669056 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669056 },
		},
	],
	rarity: "Common",
	dexId: [19],
}

export default card
