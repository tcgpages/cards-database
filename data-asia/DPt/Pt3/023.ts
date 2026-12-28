import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "パウワウ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],
	stage: "Basic",
	level: 20,

	attacks: [
		{
			name: { ja: "しっぽでたたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "こごえるかぜ" },
			damage: 20,
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677560,
				tcgplayer: 607392,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677560,
				tcgplayer: 607392,
			},
		},
	],
	rarity: "Common",
	dexId: [86],
}

export default card
