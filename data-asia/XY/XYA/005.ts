import { Card } from "../../../interfaces"
import Set from "../XYA"

const card: Card = {
	set: Set,
	name: { ja: "シシコ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "強い 相手に 立ち向かうときほど たてがみが 高温になり 全身に 力が みなぎるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほのおのたてがみ" },
			damage: 30,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564285,
				tcgplayer: 605098,
			},
		},
	],
	rarity: "None",
	dexId: [667],
}

export default card
