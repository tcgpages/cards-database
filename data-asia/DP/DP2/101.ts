import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ビッパ" },
	illustrator: "Yusuke Ohmura",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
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
				cardmarket: 699095,
				tcgplayer: 605767,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699095,
				tcgplayer: 605767,
			},
		},
	],
	rarity: "Common",
	dexId: [399],
}

export default card
