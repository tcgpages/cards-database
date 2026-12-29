import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "エアームド" },
	illustrator: "Hisao Nakamura",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ついばむ" },
			cost: ["Metal"],
		},
		{
			name: { ja: "パワーカウンター" },
			damage: "20+",
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784369 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784369,
				tcgplayer: 612999,
			},
		},
	],
	rarity: "Rare",
	dexId: [227],
}

export default card
