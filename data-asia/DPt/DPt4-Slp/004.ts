import { Card } from "../../../interfaces"
import Set from "../DPt4-Slp"

const card: Card = {
	set: Set,
	name: { ja: "ゴース" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "ガスから うまれた せいめいたい。 どくをふくんだ ガスの からだに つつまれると だれでも きぜつする。" },
	stage: "Basic",
	level: 15,

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ガスでつつむ" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "+10" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675968 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 675968,
				tcgplayer: 609406,
			},
		},
	],
	rarity: "None",
	dexId: [92],
}

export default card
