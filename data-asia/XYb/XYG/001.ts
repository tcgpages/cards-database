import { Card } from "../../../interfaces"
import Set from "../XYG"

const card: Card = {
	set: Set,
	name: { ja: "ディグダ" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 40,
	types: ["Fighting"],

	description: { ja: "皮膚が とても 薄いので 光に 照らされると 血液が 温められて 弱ってしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Fighting"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562923,
				tcgplayer: 605399,
			},
		},
	],
	rarity: "None",
	dexId: [50],
}

export default card
