import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "イーブイ" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "まわりの かんきょうに あわせて からだの つくりを かえていく のうりょくの もちぬし。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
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
				cardmarket: 669060,
				tcgplayer: 608852,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669060 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669060 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669060 },
		},
	],
	rarity: "Common",
	dexId: [133],
}

export default card
