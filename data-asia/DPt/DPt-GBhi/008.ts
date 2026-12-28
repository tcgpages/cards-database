import { Card } from "../../../interfaces"
import Set from "../DPt-GBhi"

const card: Card = {
	set: Set,
	name: { ja: "グレッグル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "せいせいどうどうと たたかうことは すくないが それも いきのびるため。 マスコットとして にんきが たかい。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "ひっかける" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "どつく" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678466,
				tcgplayer: 608963,
			},
		},
	],
	rarity: "None",
	dexId: [453],
}

export default card
