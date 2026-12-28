import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "サンド" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 20,
			cost: ["Fighting"],
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677603,
				tcgplayer: 607391,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677603 },
		},
	],
	rarity: "Common",
	dexId: [27],
}

export default card
