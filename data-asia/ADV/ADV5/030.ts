import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "タマザラシ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 40,
	types: ["Water"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こごえるいき" },
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784028,
				tcgplayer: 612488,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784028,
				tcgplayer: 612488,
			},
		},
	],
	rarity: "Common",
	dexId: [363],
}

export default card
