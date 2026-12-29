import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "アノプス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "ツメの化石" },

	attacks: [
		{
			name: { ja: "しんかそくせい" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "つきさす" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784412,
				tcgplayer: 613534,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784412,
				tcgplayer: 613534,
			},
		},
	],
	rarity: "Rare",
	dexId: [347],
}

export default card
